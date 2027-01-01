// Receives Stripe webhooks and keeps public.subscriptions in step with Stripe.
//
// Deploy with JWT verification OFF: Stripe cannot send a Supabase JWT. The
// request is authenticated by its Stripe-Signature header instead.
//
// The event only says which subscription changed. The state written to the
// database is read back from Stripe, so duplicate and out-of-order deliveries
// end in the same row.
//
// Endpoint events to enable in Stripe: checkout.session.completed and
// customer.subscription.created / updated / deleted / paused / resumed.
import {reconcile, subscriptionToRow, verifyStripeSignature} from '../_shared/billing.ts';
import {adminClient, json, stripe, StripeError} from '../_shared/stripe.ts';

type StripeEvent = {id?: string; type?: string; data?: {object?: Record<string, unknown>}};

/** Ends the handling with a 200: the event is dealt with and must not be retried. */
class Settled extends Error {
  constructor(public body: Record<string, unknown>, message: string) {
    super(message);
  }
}

function subscriptionIdOf(event: StripeEvent): string | null {
  const object = event.data?.object ?? {};
  if (event.type === 'checkout.session.completed') {
    const subscription = object.subscription;
    if (typeof subscription === 'string') return subscription;
    return (subscription as {id?: string} | null)?.id ?? null;
  }
  if (event.type?.startsWith('customer.subscription.')) {
    return typeof object.id === 'string' ? object.id : null;
  }
  return null;
}

Deno.serve(async (req: Request) => {
  if (req.method !== 'POST') return json({error: 'method_not_allowed'}, 405);

  const secret = Deno.env.get('STRIPE_WEBHOOK_SECRET') ?? '';
  if (!secret) {
    console.error('[stripe-webhook] STRIPE_WEBHOOK_SECRET is not set');
    return json({error: 'not_configured'}, 500);
  }

  // The signature covers the exact bytes, so read the body as text.
  const payload = await req.text();
  if (!(await verifyStripeSignature(payload, req.headers.get('Stripe-Signature'), secret))) {
    return json({error: 'invalid_signature'}, 400);
  }

  let event: StripeEvent;
  try {
    event = JSON.parse(payload) as StripeEvent;
  } catch {
    return json({error: 'invalid_payload'}, 400);
  }

  const subscriptionId = subscriptionIdOf(event);
  // Not about a subscription (e.g. a one-off donation checkout): acknowledge.
  if (!subscriptionId) return json({received: true, ignored: event.type ?? null});

  try {
    // Two deliveries for one subscription can overlap, so a single read and
    // write is not enough: see reconcile().
    const path = `subscriptions/${encodeURIComponent(subscriptionId)}`;
    const settled = await reconcile(
      async () => subscriptionToRow(await stripe('GET', path)),
      async (mapped) => {
        // Not one of ours, or created by hand in the dashboard. Retrying will
        // not change that, so acknowledge and leave a trace.
        if ('skip' in mapped) throw new Settled({received: true, skipped: mapped.skip}, `skipped: ${mapped.skip}`);

        const {row} = mapped;
        const {error} = await adminClient().rpc('apply_stripe_subscription', {
          p_subscription_id: row.subscriptionId,
          p_customer_id: row.customerId,
          p_plan_id: row.planId,
          p_status: row.status,
          p_current_period_end: row.currentPeriodEnd,
          p_cancel_at_period_end: row.cancelAtPeriodEnd,
          p_user_id: row.userId,
          p_workspace_id: row.workspaceId,
        });
        if (!error) return;
        // 22023 / 23xxx / P0001: the data itself is rejected (no subject, plan
        // does not fit the subject, deleted user). Permanent, so do not ask
        // Stripe to retry. Anything else is treated as transient.
        const permanent = /^(22|23)/.test(error.code ?? '') || error.code === 'P0001';
        const reason = `not applied: ${error.code} ${error.message}`;
        if (permanent) throw new Settled({received: true, rejected: error.code}, reason);
        throw new Error(reason);
      },
    );
    if (!settled) {
      console.error(`[stripe-webhook] ${event.id}: ${subscriptionId} still changing, asking for a retry`);
      return json({error: 'subscription_still_changing'}, 500);
    }

    // The subscription is written, so has_open_stripe_subscription() now
    // guards the subject and the checkout reservation has done its job.
    if (event.type === 'checkout.session.completed' && typeof event.data?.object?.id === 'string') {
      const {error: releaseError} = await adminClient()
        .from('billing_checkouts')
        .delete()
        .eq('stripe_session_id', event.data.object.id);
      if (releaseError) console.error(`[stripe-webhook] ${event.id}: reservation not released: ${releaseError.message}`);
    }

    return json({received: true});
  } catch (err) {
    if (err instanceof Settled) {
      console.warn(`[stripe-webhook] ${event.id}: ${subscriptionId} ${err.message}`);
      return json(err.body);
    }
    console.error('[stripe-webhook]', event.id, err instanceof Error ? err.message : err);
    // A 5xx makes Stripe retry with backoff for up to three days.
    return json({error: err instanceof StripeError ? 'payment_provider_error' : 'unexpected_error'}, 500);
  }
});
