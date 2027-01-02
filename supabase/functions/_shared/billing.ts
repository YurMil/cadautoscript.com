// Pure billing logic shared by the stripe-* Edge Functions. No Deno or Node
// globals beyond Web Crypto, so scripts/tests/billing.test.mjs can run it.

export const PAID_PLANS = ['pro', 'team'] as const;
export const INTERVALS = ['month', 'year'] as const;
export type PaidPlan = (typeof PAID_PLANS)[number];
export type Interval = (typeof INTERVALS)[number];

/**
 * Prices are found in Stripe by lookup key, not by id, so the same code works
 * in test and live mode and a price can be replaced without a deploy. Create
 * four recurring prices with these keys: cas_pro_month, cas_pro_year,
 * cas_team_month, cas_team_year.
 */
export const lookupKey = (plan: PaidPlan, interval: Interval): string => `cas_${plan}_${interval}`;

export function parseLookupKey(key: unknown): {plan: PaidPlan; interval: Interval} | null {
  if (typeof key !== 'string') return null;
  const match = /^cas_([a-z]+)_([a-z]+)$/.exec(key);
  if (!match) return null;
  const [, plan, interval] = match;
  if (!(PAID_PLANS as readonly string[]).includes(plan)) return null;
  if (!(INTERVALS as readonly string[]).includes(interval)) return null;
  return {plan: plan as PaidPlan, interval: interval as Interval};
}

export const isPaidPlan = (value: unknown): value is PaidPlan =>
  typeof value === 'string' && (PAID_PLANS as readonly string[]).includes(value);
export const isInterval = (value: unknown): value is Interval =>
  typeof value === 'string' && (INTERVALS as readonly string[]).includes(value);

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (value: unknown): value is string => typeof value === 'string' && UUID.test(value);

/** Flattens nested params into Stripe's form encoding: a[b][0]=c. */
export function toForm(params: Record<string, unknown>): URLSearchParams {
  const out = new URLSearchParams();
  const walk = (prefix: string, value: unknown) => {
    if (value === undefined || value === null) return;
    if (Array.isArray(value)) {
      value.forEach((item, index) => walk(`${prefix}[${index}]`, item));
    } else if (typeof value === 'object') {
      for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
        walk(prefix ? `${prefix}[${key}]` : key, item);
      }
    } else {
      out.append(prefix, String(value));
    }
  };
  walk('', params);
  return out;
}

const STATUSES = new Set([
  'trialing', 'active', 'past_due', 'paused',
  'canceled', 'unpaid', 'incomplete', 'incomplete_expired',
]);

export type SubscriptionRow = {
  subscriptionId: string;
  customerId: string;
  planId: PaidPlan;
  status: string;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
  userId: string | null;
  workspaceId: string | null;
};

type StripeSubscription = {
  id?: unknown;
  customer?: unknown;
  status?: unknown;
  current_period_end?: unknown;
  cancel_at_period_end?: unknown;
  cancel_at?: unknown;
  metadata?: Record<string, unknown> | null;
  items?: {data?: Array<{current_period_end?: unknown; price?: {lookup_key?: unknown} | null}>};
};

/**
 * Turns a Stripe subscription object into the arguments of
 * apply_stripe_subscription(). Returns a reason instead when the object cannot
 * be mapped; such a subscription was not created by this site's checkout.
 */
export function subscriptionToRow(sub: StripeSubscription): {row: SubscriptionRow} | {skip: string} {
  if (typeof sub.id !== 'string' || !sub.id.startsWith('sub_')) return {skip: 'no subscription id'};
  const customerId =
    typeof sub.customer === 'string' ? sub.customer : (sub.customer as {id?: unknown} | null)?.id;
  if (typeof customerId !== 'string') return {skip: 'no customer'};
  if (typeof sub.status !== 'string' || !STATUSES.has(sub.status)) return {skip: `unknown status ${String(sub.status)}`};

  const items = sub.items?.data ?? [];
  // The price decides the plan: a plan switch in the customer portal changes
  // the price but leaves the metadata written at checkout untouched.
  const fromPrice = items.map((item) => parseLookupKey(item.price?.lookup_key)).find(Boolean);
  const metadata = sub.metadata ?? {};
  const planId = fromPrice?.plan ?? (isPaidPlan(metadata.plan_id) ? metadata.plan_id : null);
  if (!planId) return {skip: 'no plan: price has no cas_* lookup key'};

  // Newer Stripe API versions report the period on the items.
  const periodEnds = [sub.current_period_end, ...items.map((item) => item.current_period_end)].filter(
    (value): value is number => typeof value === 'number' && Number.isFinite(value),
  );
  const currentPeriodEnd = periodEnds.length ? new Date(Math.max(...periodEnds) * 1000).toISOString() : null;

  const userId = isUuid(metadata.user_id) ? metadata.user_id : null;
  const workspaceId = isUuid(metadata.workspace_id) ? metadata.workspace_id : null;

  return {
    row: {
      subscriptionId: sub.id,
      customerId,
      planId,
      status: sub.status,
      currentPeriodEnd,
      cancelAtPeriodEnd: sub.cancel_at_period_end === true || typeof sub.cancel_at === 'number',
      // A team plan belongs to the workspace, a personal plan to the buyer.
      userId: planId === 'team' ? null : userId,
      workspaceId: planId === 'team' ? workspaceId : null,
    },
  };
}

/** Statuses after which Stripe will never charge for the subscription again. */
const FINISHED = new Set(['canceled', 'incomplete_expired']);

/**
 * Ids of the subscriptions in a Stripe list that can still charge the customer
 * and so must be cancelled before their account is deleted.
 */
export function subscriptionsToCancel(list: Array<{id?: unknown; status?: unknown}> | null | undefined): string[] {
  return (list ?? [])
    .filter((sub) => typeof sub.id === 'string' && sub.id.startsWith('sub_'))
    .filter((sub) => typeof sub.status !== 'string' || !FINISHED.has(sub.status))
    .map((sub) => sub.id as string);
}

export type CheckoutHold = {
  claimed: boolean;
  id?: string | null;
  buyer_id?: string | null;
  plan_id?: string | null;
  interval?: string | null;
  session_id?: string | null;
};

/**
 * What to do when the subject is already held by another checkout, given what
 * Stripe says about that checkout's session.
 *   reuse    send the buyer back to the session they already have open
 *   replace  the old session can go (expire it if still open), then start anew
 *   paid     it was paid; the subscription is on its way through the webhook
 *   wait     somebody else is in the middle of it
 */
export function resolveHold(
  hold: CheckoutHold,
  session: {status?: unknown; url?: unknown} | null,
  want: {buyerId: string; plan: string; interval: string},
): 'reuse' | 'replace' | 'paid' | 'wait' {
  // No session yet: another request is creating one right now.
  if (!hold.session_id || !session) return 'wait';
  if (session.status === 'complete') return 'paid';
  if (session.status !== 'open') return 'replace';
  if (hold.buyer_id !== want.buyerId) return 'wait';
  const same = hold.plan_id === want.plan && hold.interval === want.interval;
  return same && typeof session.url === 'string' && session.url ? 'reuse' : 'replace';
}

/**
 * True while a reservation belongs to a checkout request that has not attached
 * its Stripe session yet and may still do so. Such a reservation must be left
 * alone: taking it away would leave that request's session tracked by nobody.
 */
export function isPendingHold(
  checkout: {stripe_session_id?: unknown; expires_at?: unknown},
  now: number = Date.now(),
): boolean {
  if (checkout.stripe_session_id) return false;
  const expires = typeof checkout.expires_at === 'string' ? Date.parse(checkout.expires_at) : NaN;
  // An unreadable expiry is treated as pending: refusing is the safe side.
  return Number.isNaN(expires) || expires > now;
}

/**
 * Brings the database in line with Stripe for one subscription, safely against
 * another request doing the same at the same moment.
 *
 * Reading Stripe and writing the database are two steps, so two overlapping
 * requests can write in the opposite order to the one they read in, and the
 * older state would win. So after every write the state is read again: the
 * request only finishes once Stripe still says what it has just written.
 * Whichever request writes last has therefore checked its write against
 * Stripe afterwards, and corrected it if it was stale.
 *
 * Returns false if the state was still changing after maxWrites writes; the
 * caller should then fail so the delivery is retried.
 */
export async function reconcile<T>(
  read: () => Promise<T>,
  write: (state: T) => Promise<void>,
  maxWrites = 3,
): Promise<boolean> {
  let written: string | null = null;
  for (let writes = 0; ; writes += 1) {
    const state = await read();
    const key = JSON.stringify(state);
    if (key === written) return true;
    if (writes >= maxWrites) return false;
    await write(state);
    written = key;
  }
}

const encoder = new TextEncoder();
const toHex = (buffer: ArrayBuffer) =>
  [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, '0')).join('');

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * Verifies a Stripe-Signature header: `t=<unix>,v1=<hex hmac-sha256 of
 * "<t>.<payload>">`. The timestamp must be within the tolerance, which stops a
 * captured request from being replayed later.
 */
export async function verifyStripeSignature(
  payload: string,
  header: string | null,
  secret: string,
  nowSeconds: number = Math.floor(Date.now() / 1000),
  toleranceSeconds = 300,
): Promise<boolean> {
  if (!header || !secret) return false;
  let timestamp = '';
  const signatures: string[] = [];
  for (const part of header.split(',')) {
    const index = part.indexOf('=');
    if (index === -1) continue;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (key === 't') timestamp = value;
    if (key === 'v1') signatures.push(value);
  }
  if (!/^\d+$/.test(timestamp) || signatures.length === 0) return false;
  if (Math.abs(nowSeconds - Number(timestamp)) > toleranceSeconds) return false;

  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']);
  const expected = toHex(await crypto.subtle.sign('HMAC', key, encoder.encode(`${timestamp}.${payload}`)));
  return signatures.some((signature) => timingSafeEqual(signature, expected));
}
