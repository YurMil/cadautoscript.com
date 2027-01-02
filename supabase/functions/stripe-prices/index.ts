// Public price list for the pricing page: the plans that are on sale and what
// Stripe charges for them. Deploy with JWT verification OFF; it returns nothing
// that Stripe Checkout would not show to any visitor.
//
// Stripe is the single source of truth for amounts, so the site never shows a
// price that differs from the one charged.
import {INTERVALS, lookupKey, parseLookupKey, type PaidPlan} from '../_shared/billing.ts';
import {adminClient, corsHeaders, json, stripe} from '../_shared/stripe.ts';

type Price = {plan: string; interval: string; amount: number; currency: string};

const CACHE_MS = 5 * 60 * 1000;
let cache: {at: number; prices: Price[]} | null = null;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', {headers: corsHeaders});
  if (req.method !== 'GET' && req.method !== 'POST') return json({error: 'method_not_allowed'}, 405);

  try {
    if (cache && Date.now() - cache.at < CACHE_MS) return json({prices: cache.prices});

    const {data: plans, error} = await adminClient().from('plans').select('id').eq('is_public', true).neq('scope', 'any');
    if (error) throw error;
    const planIds = (plans ?? []).map((plan) => plan.id as PaidPlan);

    let prices: Price[] = [];
    if (planIds.length > 0 && Deno.env.get('STRIPE_SECRET_KEY')) {
      const keys = planIds.flatMap((plan) => INTERVALS.map((interval) => lookupKey(plan, interval)));
      const result = await stripe<{
        data: Array<{lookup_key?: string; unit_amount?: number | null; currency?: string; type?: string}>;
      }>('GET', 'prices', {lookup_keys: keys, active: true, limit: 20});
      prices = result.data.flatMap((price) => {
        const parsed = parseLookupKey(price.lookup_key);
        if (!parsed || price.type !== 'recurring' || typeof price.unit_amount !== 'number' || !price.currency) return [];
        return [{plan: parsed.plan, interval: parsed.interval, amount: price.unit_amount, currency: price.currency}];
      });
    }

    cache = {at: Date.now(), prices};
    return json({prices});
  } catch (err) {
    console.error('[stripe-prices]', err instanceof Error ? err.message : err);
    // The page treats an empty list as "not on sale" rather than failing.
    return json({prices: []});
  }
});
