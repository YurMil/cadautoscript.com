// Starts a Stripe Checkout session for a subscription.
//
// Deploy with JWT verification ON. The buyer is taken from the JWT; the body
// only says which plan, which billing interval and, for a team plan, which
// workspace. The subscription itself is written by stripe-webhook, never here.
import {isInterval, isPaidPlan, isUuid, lookupKey, resolveHold, subscriptionsToCancel, type CheckoutHold} from '../_shared/billing.ts';
import {adminClient, corsHeaders, getCaller, json, siteUrl, stripe, StripeError} from '../_shared/stripe.ts';

// How long a request may take to create its session before its hold lapses.
const HOLD_SECONDS = 120;
// Stripe keeps a session open for 24 hours by default; an hour is enough to pay
// and frees the subject sooner if the buyer walks away.
const SESSION_TTL_SECONDS = 60 * 60;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', {headers: corsHeaders});
  if (req.method !== 'POST') return json({error: 'method_not_allowed'}, 405);

  let holdId: string | null = null;
  let sessionId: string | null = null;
  let attached = false;

  try {
    const caller = await getCaller(req);
    if (!caller) return json({error: 'not_authenticated'}, 401);
    const {user, client} = caller;

    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const {plan, interval, workspaceId, locale, immediateStart} = body;
    if (!isPaidPlan(plan) || !isInterval(interval)) return json({error: 'invalid_request'}, 400);
    // The Subscription Terms let the service start inside the 14-day withdrawal
    // period only at the buyer's express request. No request, no checkout.
    if (immediateStart !== true) return json({error: 'immediate_start_required'}, 400);

    const admin = adminClient();

    const {data: planRow} = await admin.from('plans').select('id, scope, is_public').eq('id', plan).maybeSingle();
    // is_public is the switch that puts a plan on sale.
    if (!planRow || !planRow.is_public) return json({error: 'plan_unavailable'}, 409);

    let subject: {userId: string | null; workspaceId: string | null};
    if (planRow.scope === 'workspace') {
      if (!isUuid(workspaceId)) return json({error: 'workspace_required'}, 400);
      // Checked as the caller, so it is their ownership that counts.
      const {data: isOwner} = await client.rpc('is_workspace_owner', {p_workspace: workspaceId});
      if (isOwner !== true) return json({error: 'not_workspace_owner'}, 403);
      subject = {userId: null, workspaceId};
    } else {
      subject = {userId: user.id, workspaceId: null};
    }

    const hasOpenSubscription = async (): Promise<boolean> => {
      const {data, error} = await admin.rpc('has_open_stripe_subscription', {
        p_user_id: subject.userId,
        p_workspace_id: subject.workspaceId,
      });
      if (error) throw error;
      return data === true;
    };
    // Checked again once the subject is held; this early answer only spares
    // the Stripe calls below.
    if (await hasOpenSubscription()) return json({error: 'already_subscribed'}, 409);

    const prices = await stripe<{data: Array<{id: string}>}>('GET', 'prices', {
      lookup_keys: [lookupKey(plan, interval)],
      active: true,
      limit: 1,
    });
    const priceId = prices.data[0]?.id;
    if (!priceId) return json({error: 'plan_unavailable'}, 409);

    // One Stripe customer per account, created on first purchase.
    let customerId: string | undefined = (
      await admin.from('billing_customers').select('stripe_customer_id').eq('user_id', user.id).maybeSingle()
    ).data?.stripe_customer_id;
    if (!customerId) {
      const customer = await stripe<{id: string}>(
        'POST',
        'customers',
        {email: user.email, metadata: {user_id: user.id}},
        `cas-customer-${user.id}`,
      );
      const {error: insertError} = await admin
        .from('billing_customers')
        .upsert({user_id: user.id, stripe_customer_id: customer.id}, {onConflict: 'user_id', ignoreDuplicates: true});
      if (insertError) throw insertError;
      // A concurrent request may have stored its own customer first; use the stored one.
      customerId =
        (await admin.from('billing_customers').select('stripe_customer_id').eq('user_id', user.id).maybeSingle()).data
          ?.stripe_customer_id ?? customer.id;
    }

    // Only one checkout per subject may be open at a time. Without this, two
    // tabs would each get their own session and both could be paid, because
    // has_open_stripe_subscription() only sees what the webhook has written.
    const claim = async (): Promise<CheckoutHold> => {
      const {data, error} = await admin.rpc('claim_stripe_checkout', {
        p_buyer_id: user.id,
        p_plan_id: plan,
        p_interval: interval,
        p_user_id: subject.userId,
        p_workspace_id: subject.workspaceId,
        p_hold_seconds: HOLD_SECONDS,
      });
      if (error) throw error;
      return data as CheckoutHold;
    };

    let hold = await claim();
    if (!hold.claimed) {
      const existing = hold.session_id
        ? await stripe<{status?: string; url?: string; subscription?: string | {id?: string} | null}>(
            'GET',
            `checkout/sessions/${encodeURIComponent(hold.session_id)}`,
          )
        : null;
      let action = resolveHold(hold, existing, {buyerId: user.id, plan, interval});
      if (action === 'reuse') return json({url: existing?.url});
      if (action === 'paid') {
        // Paid, and normally the webhook is about to write the subscription.
        // If that subscription has since ended, the reservation is a leftover.
        const paidFor = typeof existing?.subscription === 'string' ? existing.subscription : existing?.subscription?.id;
        const ended = paidFor
          ? subscriptionsToCancel([await stripe('GET', `subscriptions/${encodeURIComponent(paidFor)}`)]).length === 0
          : false;
        if (!ended) return json({error: 'already_subscribed'}, 409);
        action = 'replace';
      }
      if (action === 'wait') return json({error: 'checkout_in_progress'}, 409);

      // Replace: make sure the old session can no longer be paid, then let go
      // of it. Stripe refuses to expire a session that has just been completed,
      // which ends this request before a second session exists.
      if (existing?.status === 'open') {
        await stripe('POST', `checkout/sessions/${encodeURIComponent(hold.session_id as string)}/expire`);
      }
      const {error: releaseError} = await admin.from('billing_checkouts').delete().eq('id', hold.id as string);
      if (releaseError) throw releaseError;
      hold = await claim();
      if (!hold.claimed) return json({error: 'checkout_in_progress'}, 409);
    }
    holdId = hold.id as string;

    // The first check ran before the subject was held. A checkout paid in
    // between has written its subscription and released its reservation, which
    // is why this claim went through. Holding the subject, the answer is final:
    // a reservation is only released by the webhook after the subscription is
    // written.
    if (await hasOpenSubscription()) {
      const {error: dropError} = await admin.from('billing_checkouts').delete().eq('id', holdId);
      if (dropError) throw dropError;
      return json({error: 'already_subscribed'}, 409);
    }

    const metadata = {
      plan_id: plan,
      user_id: user.id,
      ...(subject.workspaceId ? {workspace_id: subject.workspaceId} : {}),
      immediate_start_requested_at: new Date().toISOString(),
    };
    const session = await stripe<{id?: string; url?: string; expires_at?: number}>('POST', 'checkout/sessions', {
      mode: 'subscription',
      customer: customerId,
      client_reference_id: user.id,
      line_items: [{price: priceId, quantity: 1}],
      subscription_data: {metadata},
      metadata,
      billing_address_collection: 'auto',
      customer_update: {address: 'auto', name: 'auto'},
      tax_id_collection: {enabled: true},
      allow_promotion_codes: true,
      expires_at: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
      success_url: siteUrl('/pricing/?checkout=success', locale),
      cancel_url: siteUrl('/pricing/?checkout=cancelled', locale),
    });
    if (!session.id || !session.url) throw new Error('Stripe returned no checkout session');
    sessionId = session.id;

    // From here the reservation stands for the session until Stripe says it is
    // paid or expired.
    const expiresAt = new Date((session.expires_at ?? Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS) * 1000);
    const {data: attachedRows, error: attachError} = await admin
      .from('billing_checkouts')
      .update({stripe_session_id: session.id, expires_at: expiresAt.toISOString()})
      .eq('id', holdId)
      .select('id');
    if (attachError) throw attachError;
    // The reservation is gone: the hold lapsed and was taken over. Nothing
    // tracks this session, so it must not be payable.
    if (!attachedRows?.length) {
      await stripe('POST', `checkout/sessions/${encodeURIComponent(session.id)}/expire`);
      sessionId = null;
      return json({error: 'checkout_in_progress'}, 409);
    }
    attached = true;

    return json({url: session.url});
  } catch (err) {
    // Do not leave behind a session nobody tracks, or a hold with no session.
    if (!attached) {
      if (sessionId) {
        await stripe('POST', `checkout/sessions/${encodeURIComponent(sessionId)}/expire`).catch(() => undefined);
      }
      if (holdId) {
        await adminClient().from('billing_checkouts').delete().eq('id', holdId).is('stripe_session_id', null);
      }
    }
    console.error('[stripe-checkout]', err instanceof Error ? err.message : err);
    return json({error: err instanceof StripeError ? 'payment_provider_error' : 'unexpected_error'}, 502);
  }
});
