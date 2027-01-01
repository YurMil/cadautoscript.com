// Behavioural checks for
// supabase/migrations/20270101010000_stripe_checkout_reservations.sql on a real
// Postgres (PGlite) with a minimal Supabase scaffold.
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
  alter default privileges in schema public grant all on tables to anon, authenticated;
  alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
`);
// service_role deliberately gets no default table privileges above: the
// migration must grant what the Edge Functions need by itself.
await db.exec(migration('20260723000000_create_user_calculation_history.sql'));
await db.exec(migration('20260915000000_create_workspaces.sql'));
await db.exec(migration('20261231000000_create_plans_and_entitlements.sql'));
await db.exec(migration('20270101000000_stripe_billing.sql'));
await db.exec(migration('20270101010000_stripe_checkout_reservations.sql'));
// Applying it twice must be harmless.
await db.exec(migration('20270101010000_stripe_checkout_reservations.sql'));

const U = {
  buyer: '00000000-0000-4000-8000-00000000000a',
  other: '00000000-0000-4000-8000-00000000000b',
};
const WS = '00000000-0000-4000-8000-0000000000f1';
await db.exec(`
  insert into auth.users (id, email) values ('${U.buyer}', 'buyer@example.com'), ('${U.other}', 'other@example.com');
  insert into public.workspaces (id, name, created_by) values ('${WS}', 'Team', '${U.buyer}');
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
const claim = async (a) =>
  (
    await asService('select public.claim_stripe_checkout($1,$2,$3,$4,$5,$6) as c', [
      a.buyer ?? U.buyer, a.plan ?? 'pro', a.interval ?? 'month', a.user ?? null, a.ws ?? null, a.hold ?? 120,
    ])
  )[0].c;
const count = async () => (await asService('select count(*)::int n from public.billing_checkouts'))[0].n;

// One checkout per subject
const first = await claim({user: U.buyer});
check('the first request claims the subject', first.claimed === true && typeof first.id === 'string');
const second = await claim({user: U.buyer, interval: 'year'});
check('a second request for the same subject does not', second.claimed === false && second.id === first.id);
check(
  'it is told who holds it and for what',
  second.buyer_id === U.buyer && second.plan_id === 'pro' && second.interval === 'month' && second.session_id === null,
);
check('still one reservation', (await count()) === 1);

// Subjects are independent
check('another user can check out at the same time', (await claim({buyer: U.other, user: U.other})).claimed === true);
const team = await claim({plan: 'team', ws: WS});
check('so can a workspace, even with the same buyer', team.claimed === true);
check('a second owner cannot start another for the workspace', (await claim({buyer: U.other, plan: 'team', ws: WS})).claimed === false);

// A request that died before creating a session lets go by itself
await asService(`update public.billing_checkouts set expires_at = now() - interval '1 second' where id = $1`, [first.id]);
const retry = await claim({user: U.buyer});
check('a lapsed hold without a session is replaced', retry.claimed === true && retry.id !== first.id);

// Once a session is attached only Stripe's answer releases it
await asService(
  `update public.billing_checkouts set stripe_session_id = 'cs_test_1', expires_at = now() - interval '1 second' where id = $1`,
  [retry.id],
);
const held = await claim({user: U.buyer});
check('a hold with a session survives its expiry time', held.claimed === false && held.session_id === 'cs_test_1');
await asService(`delete from public.billing_checkouts where id = $1`, [retry.id]);
check('after release the subject can be claimed again', (await claim({user: U.buyer})).claimed === true);

// Validation
await fails('a claim needs a subject', () => claim({}), /checkout_subject_missing/);
await fails('a claim cannot have two subjects', () => claim({user: U.buyer, ws: WS}), /checkout_subject_missing/);
await asService(`delete from public.billing_checkouts where user_id = $1`, [U.other]);
await fails('unknown plan is rejected', () => claim({buyer: U.other, plan: 'gold', user: U.other}), /foreign key|violates/);
await fails('unknown interval is rejected', () => claim({buyer: U.other, interval: 'week', user: U.other}), /check constraint|violates/);
await fails(
  'session id format',
  () => asService(`update public.billing_checkouts set stripe_session_id = 'nope' where user_id = $1`, [U.buyer]),
  /check constraint/,
);

// Nothing is reachable from the browser
await fails('users cannot claim', () => asUser('buyer', `select public.claim_stripe_checkout('${U.buyer}','pro','month','${U.buyer}',null,120)`), /permission denied/);
await fails('users cannot read reservations', () => asUser('buyer', 'select * from public.billing_checkouts'), /permission denied/);
await fails('anon cannot read reservations', () => run('anon', null, 'select * from public.billing_checkouts'), /permission denied/);

// has_billing_account()
const hasAccount = async (who) => (await asUser(who, 'select public.has_billing_account() as h'))[0].h;
check('no billing account before the first checkout', (await hasAccount('buyer')) === false);
await asService(`insert into public.billing_customers (user_id, stripe_customer_id) values ('${U.buyer}', 'cus_1')`);
check('service_role can write billing customers', true);
check('the buyer now has one', (await hasAccount('buyer')) === true);
check('it is the caller\'s own answer only', (await hasAccount('other')) === false);
// An unpaid subscription grants nothing, but the account is still there to manage.
await asService(`select public.apply_stripe_subscription('sub_U','cus_1','pro','unpaid',null,false,'${U.buyer}',null)`);
check(
  'an unpaid subscription does not grant the plan',
  (await asUser('buyer', 'select public.my_entitlements() as e'))[0].e.plan === 'free',
);
check('yet the billing account is still reported', (await hasAccount('buyer')) === true);
await fails('anon cannot ask', () => run('anon', null, 'select public.has_billing_account()'), /permission denied/);

// A workspace cannot be deleted while Stripe could still charge for it
await db.exec(migration('20270101020000_stripe_workspace_deletion_guard.sql'));
await db.exec(migration('20270101020000_stripe_workspace_deletion_guard.sql'));
await db.exec(`
  insert into public.workspace_members (workspace_id, user_id, role, display_name)
    values ('${WS}', '${U.buyer}', 'owner', 'Buyer');
`);
const deleteWs = () => asUser('buyer', 'select public.delete_workspace($1)', [WS]);
const wsExists = async () => (await db.query('select count(*)::int n from public.workspaces where id = $1', [WS])).rows[0].n === 1;
await fails('not while a checkout is being created', deleteWs, /workspace_has_billing/);
await asService(`update public.billing_checkouts set stripe_session_id = 'cs_test_ws' where workspace_id = $1`, [WS]);
await fails('not while a checkout session is open', deleteWs, /workspace_has_billing/);
await asService(`delete from public.billing_checkouts where workspace_id = $1`, [WS]);
await asService(`select public.apply_stripe_subscription('sub_W','cus_1','team','active',null,false,null,'${WS}')`);
await fails('not while a Team subscription is running', deleteWs, /workspace_has_billing/);
await asService(`select public.apply_stripe_subscription('sub_W','cus_1','team','unpaid',null,false)`);
await fails('not while it is unpaid either: Stripe may still collect', deleteWs, /workspace_has_billing/);
await fails('the guard also covers a direct delete', () => db.query('delete from public.workspaces where id = $1', [WS]), /workspace_has_billing/);
check('the workspace is still there', await wsExists());
// A lapsed hold that never reached Stripe does not stand in the way.
await asService(`select public.apply_stripe_subscription('sub_W','cus_1','team','canceled',null,false)`);
await claim({plan: 'team', ws: WS});
await asService(`update public.billing_checkouts set expires_at = now() - interval '1 second' where workspace_id = $1`, [WS]);
await deleteWs();
check('once the subscription is canceled the owner can delete it', !(await wsExists()));
check(
  'and its reservation and subscription rows go with it',
  (await db.query(`select (select count(*) from public.billing_checkouts where workspace_id is not null)::int
     + (select count(*) from public.subscriptions where workspace_id is not null)::int as n`)).rows[0].n === 0,
);

// An account cannot be deleted while a checkout started from it is reserved
await db.exec(migration('20270101030000_stripe_account_deletion_guard.sql'));
await db.exec(migration('20270101030000_stripe_account_deletion_guard.sql'));
const WS2 = '00000000-0000-4000-8000-0000000000f2';
await db.exec(`
  delete from public.billing_checkouts;
  insert into public.workspaces (id, name, created_by) values ('${WS2}', 'Other team', '${U.other}');
`);
const deleteUser = (who) => db.query('delete from auth.users where id = $1', [U[who]]);
const userExists = async (who) =>
  (await db.query('select count(*)::int n from auth.users where id = $1', [U[who]])).rows[0].n === 1;
await claim({user: U.buyer});
await fails('not while their checkout is being created', () => deleteUser('buyer'), /account_has_billing/);
await asService(`update public.billing_checkouts set stripe_session_id = 'cs_test_acc' where user_id = $1`, [U.buyer]);
await fails('not while their checkout session is open', () => deleteUser('buyer'), /account_has_billing/);
await asService(`delete from public.billing_checkouts`);
// The buyer of a workspace checkout is held too, whoever's workspace it is.
await claim({plan: 'team', ws: WS2});
await fails('not while they are buying for a workspace', () => deleteUser('buyer'), /account_has_billing/);
check('the account is still there', await userExists('buyer'));
await deleteUser('other');
check('an account with no reservation is not held back', !(await userExists('other')));
// A lapsed hold that never reached Stripe does not stand in the way.
await asService(`update public.billing_checkouts set expires_at = now() - interval '1 second'`);
await deleteUser('buyer');
check('once nothing is reserved the account can be deleted', !(await userExists('buyer')));
check('and the lapsed reservation goes with it', (await count()) === 0);

console.log(`stripe-checkout-reservations: ${passed} checks passed`);
