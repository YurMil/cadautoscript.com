// Opens the Stripe customer portal for the caller: cancel, change plan, update
// the card, download invoices. Deploy with JWT verification ON.
//
// The portal needs a saved configuration in the Stripe dashboard
// (Settings → Billing → Customer portal).
import {adminClient, corsHeaders, getCaller, json, siteUrl, stripe, StripeError} from '../_shared/stripe.ts';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', {headers: corsHeaders});
  if (req.method !== 'POST') return json({error: 'method_not_allowed'}, 405);

  try {
    const caller = await getCaller(req);
    if (!caller) return json({error: 'not_authenticated'}, 401);

    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const {data} = await adminClient()
      .from('billing_customers')
      .select('stripe_customer_id')
      .eq('user_id', caller.user.id)
      .maybeSingle();
    if (!data?.stripe_customer_id) return json({error: 'no_billing_account'}, 404);

    const session = await stripe<{url?: string}>('POST', 'billing_portal/sessions', {
      customer: data.stripe_customer_id,
      return_url: siteUrl('/pricing/', body.locale),
    });
    if (!session.url) throw new Error('Stripe returned no portal URL');

    return json({url: session.url});
  } catch (err) {
    console.error('[stripe-portal]', err instanceof Error ? err.message : err);
    return json({error: err instanceof StripeError ? 'payment_provider_error' : 'unexpected_error'}, 502);
  }
});
