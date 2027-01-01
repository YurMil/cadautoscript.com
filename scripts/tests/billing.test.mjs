// Unit tests for the pure billing logic used by the stripe-* Edge Functions.
import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {
  isPendingHold,
  lookupKey,
  parseLookupKey,
  reconcile,
  resolveHold,
  subscriptionsToCancel,
  subscriptionToRow,
  toForm,
  verifyStripeSignature,
} from '../../supabase/functions/_shared/billing.ts';

const USER = '00000000-0000-4000-8000-00000000000a';
const WS = '00000000-0000-4000-8000-0000000000f1';
const sign = (payload, secret, t) =>
  `t=${t},v1=${crypto.createHmac('sha256', secret).update(`${t}.${payload}`).digest('hex')}`;

test('lookup keys round-trip and reject anything else', () => {
  assert.equal(lookupKey('pro', 'month'), 'cas_pro_month');
  assert.deepEqual(parseLookupKey('cas_team_year'), {plan: 'team', interval: 'year'});
  for (const bad of ['cas_free_month', 'cas_pro_week', 'pro_month', 'cas_pro_month_x', '', null, 42]) {
    assert.equal(parseLookupKey(bad), null, String(bad));
  }
});

test('toForm uses Stripe bracket encoding and drops empty values', () => {
  const form = toForm({
    mode: 'subscription',
    line_items: [{price: 'price_1', quantity: 1}],
    subscription_data: {metadata: {user_id: USER}},
    lookup_keys: ['a', 'b'],
    skipped: undefined,
    active: true,
  });
  assert.deepEqual([...form], [
    ['mode', 'subscription'],
    ['line_items[0][price]', 'price_1'],
    ['line_items[0][quantity]', '1'],
    ['subscription_data[metadata][user_id]', USER],
    ['lookup_keys[0]', 'a'],
    ['lookup_keys[1]', 'b'],
    ['active', 'true'],
  ]);
});

test('signature: accepts a valid one, rejects tampering, wrong secret and replays', async () => {
  const payload = '{"id":"evt_1"}';
  const now = 1_800_000_000;
  const header = sign(payload, 'whsec_test', now);
  assert.equal(await verifyStripeSignature(payload, header, 'whsec_test', now), true);
  assert.equal(await verifyStripeSignature(payload, header, 'whsec_test', now + 299), true);
  assert.equal(await verifyStripeSignature(payload + ' ', header, 'whsec_test', now), false);
  assert.equal(await verifyStripeSignature(payload, header, 'whsec_other', now), false);
  assert.equal(await verifyStripeSignature(payload, header, 'whsec_test', now + 301), false);
  assert.equal(await verifyStripeSignature(payload, null, 'whsec_test', now), false);
  assert.equal(await verifyStripeSignature(payload, header, '', now), false);
  assert.equal(await verifyStripeSignature(payload, 't=abc,v1=00', 'whsec_test', now), false);
  assert.equal(await verifyStripeSignature(payload, `t=${now}`, 'whsec_test', now), false);
  // During secret rotation Stripe sends several v1 values; any match is enough.
  assert.equal(await verifyStripeSignature(payload, `${header},v1=${'0'.repeat(64)}`, 'whsec_test', now), true);
});

const base = {
  id: 'sub_1',
  customer: 'cus_1',
  status: 'active',
  cancel_at_period_end: false,
  metadata: {plan_id: 'pro', user_id: USER},
  items: {data: [{current_period_end: 1_800_000_000, price: {lookup_key: 'cas_pro_month'}}]},
};

test('maps a personal subscription', () => {
  assert.deepEqual(subscriptionToRow(base), {
    row: {
      subscriptionId: 'sub_1',
      customerId: 'cus_1',
      planId: 'pro',
      status: 'active',
      currentPeriodEnd: new Date(1_800_000_000 * 1000).toISOString(),
      cancelAtPeriodEnd: false,
      userId: USER,
      workspaceId: null,
    },
  });
});

test('a team subscription belongs to the workspace, not the buyer', () => {
  const {row} = subscriptionToRow({
    ...base,
    metadata: {plan_id: 'team', user_id: USER, workspace_id: WS},
    items: {data: [{price: {lookup_key: 'cas_team_year'}}]},
    current_period_end: 1_700_000_000,
  });
  assert.equal(row.planId, 'team');
  assert.equal(row.userId, null);
  assert.equal(row.workspaceId, WS);
  assert.equal(row.currentPeriodEnd, new Date(1_700_000_000 * 1000).toISOString());
});

test('the price wins over checkout metadata after a plan switch', () => {
  const {row} = subscriptionToRow({...base, metadata: {plan_id: 'team', user_id: USER}});
  assert.equal(row.planId, 'pro');
});

test('cancel_at counts as cancelling; expanded customer objects are accepted', () => {
  const {row} = subscriptionToRow({...base, customer: {id: 'cus_9'}, cancel_at: 1_800_000_000});
  assert.equal(row.cancelAtPeriodEnd, true);
  assert.equal(row.customerId, 'cus_9');
});

test('skips subscriptions that are not ours or malformed', () => {
  assert.ok('skip' in subscriptionToRow({...base, metadata: {}, items: {data: [{price: {lookup_key: 'other'}}]}}));
  assert.ok('skip' in subscriptionToRow({...base, status: 'weird'}));
  assert.ok('skip' in subscriptionToRow({...base, id: 'nope'}));
  assert.ok('skip' in subscriptionToRow({...base, customer: null}));
  // A non-UUID user id is dropped rather than passed to the database.
  assert.equal(subscriptionToRow({...base, metadata: {user_id: "x'; drop"}}).row.userId, null);
});

test('only subscriptions that can still charge are cancelled on account deletion', () => {
  const list = [
    {id: 'sub_active', status: 'active'},
    {id: 'sub_unpaid', status: 'unpaid'},
    {id: 'sub_paused', status: 'paused'},
    {id: 'sub_incomplete', status: 'incomplete'},
    {id: 'sub_done', status: 'canceled'},
    {id: 'sub_never', status: 'incomplete_expired'},
    {id: 'sub_unknown'},
    {id: 'cus_not_a_subscription', status: 'active'},
  ];
  assert.deepEqual(subscriptionsToCancel(list), ['sub_active', 'sub_unpaid', 'sub_paused', 'sub_incomplete', 'sub_unknown']);
  assert.deepEqual(subscriptionsToCancel(null), []);
});

test('a second checkout for a held subject never gets a second payable session', () => {
  const want = {buyerId: USER, plan: 'pro', interval: 'month'};
  const hold = {claimed: false, id: 'h', buyer_id: USER, plan_id: 'pro', interval: 'month', session_id: 'cs_1'};
  const open = {status: 'open', url: 'https://checkout.stripe.com/c/pay/cs_1'};

  // Same buyer, same choice: back to the session they already have.
  assert.equal(resolveHold(hold, open, want), 'reuse');
  // A different choice replaces the old session (the caller expires it first).
  assert.equal(resolveHold(hold, open, {...want, interval: 'year'}), 'replace');
  assert.equal(resolveHold(hold, open, {...want, plan: 'team'}), 'replace');
  assert.equal(resolveHold(hold, {status: 'open'}, want), 'replace');
  // Paid but not yet written by the webhook.
  assert.equal(resolveHold(hold, {status: 'complete'}, want), 'paid');
  assert.equal(resolveHold(hold, {status: 'expired'}, want), 'replace');
  // Another owner of the same workspace is paying right now.
  assert.equal(resolveHold({...hold, buyer_id: WS}, open, want), 'wait');
  // Another request is still creating its session.
  assert.equal(resolveHold({...hold, session_id: null}, null, want), 'wait');
});

test('a reservation whose session is still being created is left alone', () => {
  const now = Date.parse('2027-01-01T12:00:00Z');
  const later = '2027-01-01T12:01:00Z';
  const earlier = '2027-01-01T11:59:00Z';

  // No session yet and the hold has not lapsed: the request is still running.
  assert.equal(isPendingHold({stripe_session_id: null, expires_at: later}, now), true);
  // Lapsed without a session: that request is gone.
  assert.equal(isPendingHold({stripe_session_id: null, expires_at: earlier}, now), false);
  // With a session the reservation can be dealt with through Stripe.
  assert.equal(isPendingHold({stripe_session_id: 'cs_test_1', expires_at: later}, now), false);
  // An expiry that cannot be read is not a reason to take the hold away.
  assert.equal(isPendingHold({stripe_session_id: null}, now), true);
  assert.equal(isPendingHold({stripe_session_id: null, expires_at: 'soon'}, now), true);
});

test('an overlapping webhook cannot leave an older state in the database', async () => {
  // Request A read "active" before the cancellation; request B has since
  // written "canceled". A now writes its stale state, then must notice.
  let stripeState = 'active';
  let database = null;
  const reads = [];
  const a = reconcile(
    async () => {
      reads.push(stripeState);
      const seen = stripeState;
      // After A's first read Stripe moves on and B writes the new state.
      if (reads.length === 1) {
        stripeState = 'canceled';
        database = 'canceled';
      }
      return {status: seen};
    },
    async (state) => {
      database = state.status;
    },
  );
  assert.equal(await a, true);
  assert.equal(database, 'canceled');
  assert.deepEqual(reads, ['active', 'canceled', 'canceled']);
});

test('a quiet subscription costs one write and one confirming read', async () => {
  let writes = 0;
  let reads = 0;
  const settled = await reconcile(
    async () => {
      reads += 1;
      return {status: 'active'};
    },
    async () => {
      writes += 1;
    },
  );
  assert.deepEqual([settled, writes, reads], [true, 1, 2]);
});

test('a subscription that never settles is handed back for a retry', async () => {
  let n = 0;
  let writes = 0;
  const settled = await reconcile(
    async () => ({n: (n += 1)}),
    async () => {
      writes += 1;
    },
  );
  assert.deepEqual([settled, writes], [false, 3]);
});

test('a failed write is not swallowed', async () => {
  await assert.rejects(
    reconcile(async () => ({status: 'active'}), async () => {
      throw new Error('database down');
    }),
    /database down/,
  );
});
