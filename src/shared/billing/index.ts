import {supabase} from '@site/src/lib/supabaseClient';

/**
 * Paid plans (Stripe). Everything that matters is decided on the server:
 * the stripe-* Edge Functions take the buyer from the JWT, Stripe holds the
 * prices, and the webhook writes the subscription. Nothing here is a security
 * boundary.
 */

export type PaidPlan = 'pro' | 'team';
export type BillingInterval = 'month' | 'year';

export type PlanPrice = {plan: PaidPlan; interval: BillingInterval; amount: number; currency: string};
export type PlanLimit = {planId: string; limitKey: string; value: number};
export type MySubscription = {
  id: string;
  planId: string;
  status: string;
  userId: string | null;
  workspaceId: string | null;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
};

/** Error codes returned by the functions, mapped to `pricing.errors.*` keys. */
export class BillingError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

async function invoke<T>(name: string, body: Record<string, unknown>): Promise<T> {
  const {data, error} = await supabase.functions.invoke(name, {body});
  if (error) {
    // supabase-js hides the JSON body of a non-2xx response behind the error.
    let code = 'unexpected_error';
    try {
      const parsed = await (error as {context?: Response}).context?.json();
      if (parsed && typeof parsed.error === 'string') code = parsed.error;
    } catch {
      /* keep the generic code */
    }
    throw new BillingError(code);
  }
  if (data && typeof data === 'object' && typeof (data as {error?: unknown}).error === 'string') {
    throw new BillingError((data as {error: string}).error);
  }
  return data as T;
}

/** Plans on sale and their Stripe prices. Empty when nothing is on sale. */
export async function listPrices(): Promise<PlanPrice[]> {
  try {
    const data = await invoke<{prices?: PlanPrice[]}>('stripe-prices', {});
    return Array.isArray(data?.prices) ? data.prices : [];
  } catch {
    return [];
  }
}

export async function listPlanLimits(): Promise<PlanLimit[]> {
  const {data, error} = await supabase.from('plan_limits').select('plan_id, limit_key, value');
  if (error) return [];
  return ((data ?? []) as Array<{plan_id: string; limit_key: string; value: number}>).map((row) => ({
    planId: row.plan_id,
    limitKey: row.limit_key,
    value: row.value,
  }));
}

const LIVE = new Set(['trialing', 'active', 'past_due']);

/** The caller's own and workspace subscriptions that currently grant access. */
export async function listMySubscriptions(): Promise<MySubscription[]> {
  const {data, error} = await supabase
    .from('subscriptions')
    .select('id, plan_id, status, user_id, workspace_id, current_period_end, cancel_at_period_end');
  if (error) return [];
  type Row = {
    id: string;
    plan_id: string;
    status: string;
    user_id: string | null;
    workspace_id: string | null;
    current_period_end: string | null;
    cancel_at_period_end: boolean;
  };
  return ((data ?? []) as Row[])
    .filter((row) => LIVE.has(row.status))
    .filter((row) => !row.current_period_end || new Date(row.current_period_end).getTime() > Date.now())
    .map((row) => ({
      id: row.id,
      planId: row.plan_id,
      status: row.status,
      userId: row.user_id,
      workspaceId: row.workspace_id,
      currentPeriodEnd: row.current_period_end,
      cancelAtPeriodEnd: row.cancel_at_period_end,
    }));
}

/**
 * Whether the caller has a billing account at Stripe. This, not a subscription
 * that currently grants access, decides whether the billing portal is offered:
 * someone whose subscription is unpaid or paused needs the portal most.
 */
export async function hasBillingAccount(): Promise<boolean> {
  const {data, error} = await supabase.rpc('has_billing_account');
  return !error && data === true;
}

/** Creates a Checkout session and returns the Stripe URL to send the buyer to. */
export async function startCheckout(input: {
  plan: PaidPlan;
  interval: BillingInterval;
  workspaceId?: string;
  locale: string;
  /** The buyer's express request that the service starts before the withdrawal period ends. */
  immediateStart: boolean;
}): Promise<string> {
  const data = await invoke<{url?: string}>('stripe-checkout', input);
  if (!data?.url) throw new BillingError('unexpected_error');
  return data.url;
}

/** Returns the URL of the Stripe customer portal for the caller. */
export async function openBillingPortal(locale: string): Promise<string> {
  const data = await invoke<{url?: string}>('stripe-portal', {locale});
  if (!data?.url) throw new BillingError('unexpected_error');
  return data.url;
}

export function formatPrice(amount: number, currency: string, locale: string): string {
  const tag = locale === 'ua' ? 'uk' : locale;
  try {
    return new Intl.NumberFormat(tag, {
      style: 'currency',
      currency: currency.toUpperCase(),
      minimumFractionDigits: amount % 100 === 0 ? 0 : 2,
    }).format(amount / 100);
  } catch {
    return `${(amount / 100).toFixed(2)} ${currency.toUpperCase()}`;
  }
}
