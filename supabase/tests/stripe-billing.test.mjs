// Behavioural checks for supabase/migrations/20270101000000_stripe_billing.sql
// on a real Postgres (PGlite) with a minimal Supabase scaffold.
//
// Run with: pnpm test:db
import {PGlite} from '@electric-sql/pglite';
import fs from 'node:fs';
import assert from 'node:assert/strict';

const migration = (name) => fs.readFileSync(new URL(`../migrations/${name}`, import.meta.url), 'utf8');
const db = new PGlite();

await db.exec(`
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;
  create schema auth;
  create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb default '{}'::jsonb);
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  grant usage on schema auth to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;
  grant usage on schema public to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
`);
await db.exec(migration('20260723000000_create_user_calculation_history.sql'));
await db.exec(migration('20260915000000_create_workspaces.sql'));
await db.exec(migration('20261231000000_create_plans_and_entitlements.sql'));
await db.exec(migration('20270101000000_stripe_billing.sql'));
// Applying it twice must be harmless.
await db.exec(migration('20270101000000_stripe_billing.sql'));

const U = {
  buyer: '00000000-0000-4000-8000-00000000000a',
  other: '00000000-0000-4000-8000-00000000000b',
};
const WS = '00000000-0000-4000-8000-0000000000f1';
await db.exec(`
  insert into auth.users (id, email) values ('${U.buyer}', 'buyer@example.com'), ('${U.other}', 'other@example.com');
  insert into public.workspaces (id, name, created_by) values ('${WS}', 'Team', '${U.buyer}');
  insert into public.workspace_members (workspace_id, user_id, role, display_name)
    values ('${WS}', '${U.buyer}', 'owner', 'Buyer');
`);

let passed = 0;
const run = async (role, who, sql, params = []) => {
  await db.exec(`reset role; select set_config('request.jwt.claim.sub', '${who ? U[who] : ''}', false);`);
  await db.exec(`set role ${role}`);
  try {
    return (await db.query(sql, params)).rows;
  } finally {
    await db.exec('reset role');
  }
};
const asService = (sql, params) => run('service_role', null, sql, params);
const asUser = (who, sql, params) => run('authenticated', who, sql, params);
const check = (label, cond) => {
  assert.ok(cond, label);
  passed += 1;
};
const fails = async (label, fn, pattern) => {
  await assert.rejects(fn, pattern, label);
  passed += 1;
};
const apply = (a) =>
  asService(
    `select public.apply_stripe_subscription($1,$2,$3,$4,$5,$6,$7,$8) as id`,
    [a.sub, a.cus ?? 'cus_1', a.plan, a.status, a.end ?? null, a.cancel ?? false, a.user ?? null, a.ws ?? null],
  );
const plan = async (who) => (await asUser(who, 'select public.my_entitlements() as e'))[0].e.plan;
const future = new Date(Date.now() + 30 * 864e5).toISOString();
const past = new Date(Date.now() - 864e5).toISOString();

// A new personal subscription
check('buyer starts on free', (await plan('buyer')) === 'free');
const created = (await apply({sub: 'sub_A', plan: 'pro', status: 'active', end: future, user: U.buyer}))[0].id;
check('apply returns the row id', typeof created === 'string');
check('buyer is now on pro', (await plan('buyer')) === 'pro');
check('another user is unaffected', (await plan('other')) === 'free');

// Replay and update are idempotent and keyed by the Stripe id
const again = (await apply({sub: 'sub_A', plan: 'pro', status: 'active', end: future, user: U.buyer}))[0].id;
check('replaying the same state keeps one row', again === created);
await apply({sub: 'sub_A', plan: 'pro', status: 'active', end: future, cancel: true});
let row = (await asService(`select * from public.subscriptions where provider_subscription_id = 'sub_A'`))[0];
check('update without a subject works once the row exists', row.cancel_at_period_end === true && row.user_id === U.buyer);
check('the stripe ids are stored', row.provider === 'stripe' && row.provider_customer_id === 'cus_1');

// The subject is fixed at creation
await apply({sub: 'sub_A', plan: 'pro', status: 'active', end: future, user: U.other});
row = (await asService(`select user_id from public.subscriptions where provider_subscription_id = 'sub_A'`))[0];
check('a later call cannot move the subscription to another user', row.user_id === U.buyer);

// Status changes flow through to entitlements
await apply({sub: 'sub_A', plan: 'pro', status: 'past_due', end: future});
check('past_due keeps access while Stripe retries', (await plan('buyer')) === 'pro');
await apply({sub: 'sub_A', plan: 'pro', status: 'canceled', end: past});
check('canceled falls back to free', (await plan('buyer')) === 'free');
check(
  'still one row for the subscription',
  (await asService(`select count(*)::int n from public.subscriptions where provider_subscription_id = 'sub_A'`))[0].n === 1,
);

// Open-subscription check used by checkout
const open = async (user, ws) =>
  (await asService('select public.has_open_stripe_subscription($1,$2) as o', [user ?? null, ws ?? null]))[0].o;
check('a canceled subscription is not open', (await open(U.buyer)) === false);
await apply({sub: 'sub_B', plan: 'pro', status: 'incomplete', user: U.buyer});
check('an incomplete one is open', (await open(U.buyer)) === true);
check('open check is per subject', (await open(U.other)) === false && (await open(null, WS)) === false);

// Team plan on a workspace
await apply({sub: 'sub_T', plan: 'team', status: 'active', end: future, ws: WS, cus: 'cus_1'});
const ent = (await asUser('buyer', 'select public.my_entitlements() as e'))[0].e;
check('the workspace is on team', ent.workspaces[WS].plan === 'team');
check('workspace subscription is open', (await open(null, WS)) === true);

// Validation
await fails('a new row needs a subject', () => apply({sub: 'sub_X', plan: 'pro', status: 'active'}), /subscription_subject_missing/);
await fails(
  'a new row cannot have two subjects',
  () => apply({sub: 'sub_X', plan: 'pro', status: 'active', user: U.buyer, ws: WS}),
  /subscription_subject_missing/,
);
await fails('malformed subscription id', () => apply({sub: 'nope', plan: 'pro', status: 'active', user: U.buyer}), /invalid_subscription_id/);
await fails('plan must fit the subject', () => apply({sub: 'sub_X', plan: 'team', status: 'active', user: U.buyer}), /belongs to a workspace/);
await fails('unknown plan', () => apply({sub: 'sub_X', plan: 'gold', status: 'active', user: U.buyer}), /foreign key|violates/);
await fails('unknown status', () => apply({sub: 'sub_X', plan: 'pro', status: 'weird', user: U.buyer}), /check constraint|violates/);

// Nothing is reachable from the browser
await fails('users cannot call apply', () => asUser('buyer', `select public.apply_stripe_subscription('sub_Z','cus_1','pro','active',null,false,'${U.buyer}',null)`), /permission denied/);
await fails('users cannot call the open check', () => asUser('buyer', `select public.has_open_stripe_subscription('${U.buyer}', null)`), /permission denied/);
await fails('users cannot read billing customers', () => asUser('buyer', 'select * from public.billing_customers'), /permission denied/);
await fails('anon cannot read billing customers', () => run('anon', null, 'select * from public.billing_customers'), /permission denied/);

// billing_customers
await asService(`insert into public.billing_customers (user_id, stripe_customer_id) values ('${U.buyer}', 'cus_1')`);
await fails('one customer per user', () => asService(`insert into public.billing_customers (user_id, stripe_customer_id) values ('${U.buyer}', 'cus_2')`), /duplicate key/);
await fails('one user per customer', () => asService(`insert into public.billing_customers (user_id, stripe_customer_id) values ('${U.other}', 'cus_1')`), /duplicate key/);
await fails('customer id format', () => asService(`insert into public.billing_customers (user_id, stripe_customer_id) values ('${U.other}', 'x')`), /check constraint/);
await db.exec(`delete from auth.users where id = '${U.buyer}'`);
check('deleting the account removes its customer mapping', (await asService('select count(*)::int n from public.billing_customers'))[0].n === 0);

console.log(`stripe-billing: ${passed} checks passed`);
