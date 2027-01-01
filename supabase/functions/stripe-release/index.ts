// Ends everything at Stripe that could charge for a workspace, so that the
// workspace can be deleted. Deploy with JWT verification ON.
//
// Called by the site when delete_workspace() is refused with
// workspace_has_billing. Only the workspace owner may call it. It expires an
// open Checkout session, cancels the subscription immediately and writes the
// result to the database, after which the deletion goes through.
import {isPendingHold, isUuid, subscriptionToRow, subscriptionsToCancel} from '../_shared/billing.ts';
import {adminClient, corsHeaders, getCaller, json, stripe, StripeError} from '../_shared/stripe.ts';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', {headers: corsHeaders});
  if (req.method !== 'POST') return json({error: 'method_not_allowed'}, 405);

  try {
    const caller = await getCaller(req);
    if (!caller) return json({error: 'not_authenticated'}, 401);

    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const {workspaceId} = body;
    if (!isUuid(workspaceId)) return json({error: 'workspace_required'}, 400);
    // Checked as the caller, so it is their ownership that counts.
    const {data: isOwner} = await caller.client.rpc('is_workspace_owner', {p_workspace: workspaceId});
    if (isOwner !== true) return json({error: 'not_workspace_owner'}, 403);

    const admin = adminClient();
    const subscriptionIds = new Set<string>();

    // Checkouts first, so that nothing new can be paid while the rest is undone.
    const {data: checkouts, error: checkoutError} = await admin
      .from('billing_checkouts')
      .select('id, stripe_session_id, expires_at')
      .eq('workspace_id', workspaceId);
    if (checkoutError) throw checkoutError;
    // A checkout request is creating its session right now. Its reservation
    // keeps the workspace from being deleted under it, so it stays, and the
    // owner has to try again once that checkout can be expired.
    if ((checkouts ?? []).some((checkout) => isPendingHold(checkout))) {
      return json({error: 'checkout_in_progress'}, 409);
    }
    for (const checkout of checkouts ?? []) {
      if (checkout.stripe_session_id) {
        const path = `checkout/sessions/${encodeURIComponent(checkout.stripe_session_id as string)}`;
        const session = await stripe<{status?: string; subscription?: string | {id?: string} | null}>('GET', path);
        if (session.status === 'open') {
          await stripe('POST', `${path}/expire`);
        } else if (session.status === 'complete') {
          // Paid a moment ago; the webhook may not have written it yet.
          const paidFor = typeof session.subscription === 'string' ? session.subscription : session.subscription?.id;
          if (paidFor) subscriptionIds.add(paidFor);
        }
      }
      // Matched on the session as read above: a reservation that has changed
      // since then stays, and the deletion is refused until the next attempt.
      const release = admin.from('billing_checkouts').delete().eq('id', checkout.id as string);
      const {error: releaseError} = await (checkout.stripe_session_id
        ? release.eq('stripe_session_id', checkout.stripe_session_id as string)
        : release.is('stripe_session_id', null));
      if (releaseError) throw releaseError;
    }

    const {data: rows, error: rowsError} = await admin
      .from('subscriptions')
      .select('provider_subscription_id')
      .eq('workspace_id', workspaceId)
      .eq('provider', 'stripe')
      .not('status', 'in', '(canceled,incomplete_expired)');
    if (rowsError) throw rowsError;
    for (const row of rows ?? []) {
      if (row.provider_subscription_id) subscriptionIds.add(row.provider_subscription_id as string);
    }

    for (const id of subscriptionIds) {
      const path = `subscriptions/${encodeURIComponent(id)}`;
      let subscription = await stripe('GET', path);
      if (subscriptionsToCancel([subscription]).length > 0) subscription = await stripe('DELETE', path);

      // Record the end here rather than wait for the webhook: the deletion
      // that follows this call is refused until the row says it is over.
      const mapped = subscriptionToRow(subscription);
      if ('skip' in mapped) continue;
      const {row} = mapped;
      const {error} = await admin.rpc('apply_stripe_subscription', {
        p_subscription_id: row.subscriptionId,
        p_customer_id: row.customerId,
        p_plan_id: row.planId,
        p_status: row.status,
        p_current_period_end: row.currentPeriodEnd,
        p_cancel_at_period_end: row.cancelAtPeriodEnd,
        p_user_id: row.userId,
        p_workspace_id: row.workspaceId,
      });
      if (error) throw error;
    }

    return json({ok: true});
  } catch (err) {
    console.error('[stripe-release]', err instanceof Error ? err.message : err);
    return json({error: err instanceof StripeError ? 'payment_provider_error' : 'unexpected_error'}, 502);
  }
});
