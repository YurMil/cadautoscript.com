// Starts a Stripe Checkout session for a subscription.
//
// Deploy with JWT verification ON. The buyer is taken from the JWT; the body
// only says which plan, which billing interval and, for a team plan, which
// workspace. The subscription itself is written by stripe-webhook, never here.
import {isInterval, isPaidPlan, isUuid, lookupKey} from '../_shared/billing.ts';
import {adminClient, corsHeaders, getCaller, json, siteUrl, stripe, StripeError} from '../_shared/stripe.ts';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', {headers: corsHeaders});
  if (req.method !== 'POST') return json({error: 'method_not_allowed'}, 405);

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

    const {data: alreadyOpen, error: openError} = await admin.rpc('has_open_stripe_subscription', {
      p_user_id: subject.userId,
      p_workspace_id: subject.workspaceId,
    });
    if (openError) throw openError;
    if (alreadyOpen === true) return json({error: 'already_subscribed'}, 409);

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

    const metadata = {
      plan_id: plan,
      user_id: user.id,
      ...(subject.workspaceId ? {workspace_id: subject.workspaceId} : {}),
      immediate_start_requested_at: new Date().toISOString(),
    };
    const session = await stripe<{url?: string}>('POST', 'checkout/sessions', {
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
      success_url: siteUrl('/pricing/?checkout=success', locale),
      cancel_url: siteUrl('/pricing/?checkout=cancelled', locale),
    });
    if (!session.url) throw new Error('Stripe returned no checkout URL');

    return json({url: session.url});
  } catch (err) {
    console.error('[stripe-checkout]', err instanceof Error ? err.message : err);
    return json({error: err instanceof StripeError ? 'payment_provider_error' : 'unexpected_error'}, 502);
  }
});
