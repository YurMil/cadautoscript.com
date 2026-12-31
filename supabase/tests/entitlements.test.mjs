// Behavioural checks for
// supabase/migrations/20261231000000_create_plans_and_entitlements.sql
// on a real Postgres (PGlite, in-process WASM) with a minimal Supabase scaffold:
// API roles, auth.users and auth.uid() driven by request.jwt.claim.sub.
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
  -- Supabase grants table/function privileges to API roles by default.
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
`);

// The two migrations whose limits this one rewires, then the migration itself.
await db.exec(migration('20260723000000_create_user_calculation_history.sql'));
await db.exec(migration('20260915000000_create_workspaces.sql'));
await db.exec(migration('20261231000000_create_plans_and_entitlements.sql'));
// Applying it twice must be harmless.
await db.exec(migration('20261231000000_create_plans_and_entitlements.sql'));

const U = {
  free: '00000000-0000-4000-8000-00000000000a',
  pro: '00000000-0000-4000-8000-00000000000b',
  lapsed: '00000000-0000-4000-8000-00000000000c',
  member: '00000000-0000-4000-8000-00000000000d',
  outsider: '00000000-0000-4000-8000-00000000000e',
};
await db.exec(
  `insert into auth.users (id, email) values ${Object.entries(U)
    .map(([name, id]) => `('${id}', '${name}@example.com')`)
    .join(', ')};`,
);

let passed = 0;
const as = async (who, sql, params = []) => {
  await db.exec(`reset role; select set_config('request.jwt.claim.sub', '${who ? U[who] : ''}', false);`);
  await db.exec(who ? 'set role authenticated' : 'set role anon');
  try {
    return (await db.query(sql, params)).rows;
  } finally {
    await db.exec('reset role');
  }
};
// The payment webhook and the dashboard write as service_role / superuser.
const asService = async (sql, params = []) => {
  await db.exec(`reset role; select set_config('request.jwt.claim.sub', '', false); set role service_role;`);
  try {
    return (await db.query(sql, params)).rows;
  } finally {
    await db.exec('reset role');
  }
};
const fails = async (label, run, pattern) => {
  await assert.rejects(run, pattern, label);
  passed += 1;
};
const check = (label, cond) => {
  assert.ok(cond, label);
  passed += 1;
};
const entitlements = async (who) => (await as(who, 'select public.my_entitlements() as e'))[0].e;
const saveCalculations = (who, count) =>
  as(
    who,
    `insert into public.user_calculation_history (user_id, utility_id, state)
     select $1::uuid, 'pipe-cutter', jsonb_build_object('n', g) from generate_series(1, $2::int) g`,
    [U[who], count],
  );
const historyCount = async (who) =>
  Number((await as(who, 'select count(*) as n from public.user_calculation_history'))[0].n);

// --- catalogue -------------------------------------------------------------
const plans = await as(null, 'select id, scope, is_public from public.plans order by id');
check('anon can read the plan catalogue', plans.map((p) => p.id).join() === 'free,pro,team');
check('only the free plan is public', plans.filter((p) => p.is_public).map((p) => p.id).join() === 'free');
check('free limits match the old constants', (await as(null,
  `select string_agg(limit_key || '=' || value, ',' order by limit_key) as s
   from public.plan_limits where plan_id = 'free'`))[0].s ===
  'calculation_history_entries=50,owned_workspaces=10,workspace_calculation_entries=200,workspace_members=25');
await fails('a user cannot edit the catalogue', () =>
  as('free', `update public.plan_limits set value = 999999 where plan_id = 'free'`), /permission denied/);
await fails('a user cannot add a feature to a plan', () =>
  as('free', `insert into public.plan_features (plan_id, feature_key) values ('free', 'webstep.dfm')`),
  /permission denied/);

// --- subscriptions are server-written ---------------------------------------
await fails('a user cannot subscribe themselves', () =>
  as('free', `insert into public.subscriptions (user_id, plan_id, status) values ($1, 'pro', 'active')`, [U.free]),
  /permission denied/);

await asService(
  `insert into public.subscriptions (user_id, plan_id, status, provider, provider_customer_id, provider_subscription_id, current_period_end)
   values ($1, 'pro', 'active', 'stripe', 'cus_test', 'sub_test_pro', now() + interval '30 days')`,
  [U.pro],
);
await asService(
  `insert into public.subscriptions (user_id, plan_id, status, current_period_end)
   values ($1, 'pro', 'active', now() - interval '1 day')`,
  [U.lapsed],
);
await fails('the free plan cannot be subscribed to', () =>
  asService(`insert into public.subscriptions (user_id, plan_id, status) values ($1, 'free', 'active')`, [U.free]),
  /default and cannot be subscribed/);
await fails('a workspace plan cannot be attached to a user', () =>
  asService(`insert into public.subscriptions (user_id, plan_id, status) values ($1, 'team', 'active')`, [U.free]),
  /belongs to a workspace/);
await fails('a subscription needs exactly one subject', () =>
  asService(`insert into public.subscriptions (plan_id, status) values ('pro', 'active')`),
  /subscriptions_one_subject|belongs to a user/);
await fails('a provider subscription maps to one row', () =>
  asService(
    `insert into public.subscriptions (user_id, plan_id, status, provider, provider_subscription_id)
     values ($1, 'pro', 'active', 'stripe', 'sub_test_pro')`,
    [U.free],
  ), /duplicate key/);

const own = await as('pro', 'select plan_id, status from public.subscriptions');
check('a user reads their own subscription', own.length === 1 && own[0].plan_id === 'pro');
check('a user does not see other subscriptions',
  (await as('free', 'select id from public.subscriptions')).length === 0);
await fails('provider identifiers are not readable by the browser', () =>
  as('pro', 'select provider_customer_id from public.subscriptions'), /permission denied/);
await fails('a user cannot change their subscription', () =>
  as('pro', `update public.subscriptions set current_period_end = now() + interval '10 years'`),
  /permission denied/);
await fails('a user cannot delete a subscription', () =>
  as('pro', 'delete from public.subscriptions'), /permission denied/);
await fails('internal resolvers are not callable by users', () =>
  as('free', 'select public.effective_user_plan($1)', [U.pro]), /permission denied/);

// --- plan resolution --------------------------------------------------------
check('no subscription means free', (await entitlements('free')).plan === 'free');
check('an active subscription means pro', (await entitlements('pro')).plan === 'pro');
check('an expired period falls back to free', (await entitlements('lapsed')).plan === 'free');
check('anon gets the free plan and no features',
  (await entitlements(null)).plan === 'free' && (await entitlements(null)).features.length === 0);
const proView = await entitlements('pro');
check('pro limits override free ones', proView.limits.calculation_history_entries === 1000);
check('limits a plan does not set are inherited from free', proView.limits.workspace_members === 25);

await asService(`update public.subscriptions set status = 'past_due' where user_id = $1`, [U.pro]);
check('past_due keeps access while the charge is retried', (await entitlements('pro')).plan === 'pro');
await asService(`update public.subscriptions set status = 'canceled' where user_id = $1`, [U.pro]);
check('canceled falls back to free', (await entitlements('pro')).plan === 'free');
await asService(`update public.subscriptions set status = 'active' where user_id = $1`, [U.pro]);
const touched = await asService(
  `select updated_at > created_at as moved from public.subscriptions where user_id = $1`, [U.pro]);
check('updates stamp updated_at', touched[0].moved === true);

// --- features ---------------------------------------------------------------
await db.exec(`
  insert into public.plan_features (plan_id, feature_key) values
    ('pro', 'webstep.dfm'), ('team', 'workspace.audit');
`);
const has = async (who, feature) =>
  (await as(who, 'select public.has_entitlement($1) as ok', [feature]))[0].ok;
check('a pro user has a pro feature', (await has('pro', 'webstep.dfm')) === true);
check('a free user does not', (await has('free', 'webstep.dfm')) === false);
check('a lapsed user does not', (await has('lapsed', 'webstep.dfm')) === false);
check('anon never has a feature', (await has(null, 'webstep.dfm')) === false);
check('an unknown feature is denied', (await has('pro', 'does.not.exist')) === false);
check('features are listed for the UI', (await entitlements('pro')).features.join() === 'webstep.dfm');

// --- personal history limit --------------------------------------------------
await saveCalculations('free', 55);
check('free history is capped at 50', (await historyCount('free')) === 50);
await saveCalculations('pro', 55);
check('pro history keeps all 55', (await historyCount('pro')) === 55);
await saveCalculations('lapsed', 55);
check('a lapsed subscriber is capped like free', (await historyCount('lapsed')) === 50);

// --- owned-workspace limit ---------------------------------------------------
const createWorkspace = async (who, name) =>
  (await as(who, 'select public.create_workspace($1) as id', [name]))[0].id;
for (let i = 0; i < 10; i += 1) await createWorkspace('free', `free ${i}`);
await fails('free stops at 10 owned workspaces', () => createWorkspace('free', 'one too many'), /Workspace limit reached/);
for (let i = 0; i < 11; i += 1) await createWorkspace('pro', `pro ${i}`);
check('pro can own more than 10', true);

// --- workspace limits follow the workspace's plan -----------------------------
// Shrink the free allowances so the caps are cheap to reach.
await db.exec(`
  update public.plan_limits set value = 2 where plan_id = 'free' and limit_key = 'workspace_members';
  update public.plan_limits set value = 3 where plan_id = 'free' and limit_key = 'workspace_calculation_entries';
  update public.plan_limits set value = 3 where plan_id = 'team' and limit_key = 'workspace_members';
  update public.plan_limits set value = 6 where plan_id = 'team' and limit_key = 'workspace_calculation_entries';
`);
const ws = await createWorkspace('pro', 'Vessel team');
const invite = async () => (await as('pro', 'select public.create_workspace_invite($1) as c', [ws]))[0].c;
const join = (who, code) => as(who, 'select public.accept_workspace_invite($1)', [code]);
const share = (who, count) =>
  as(
    who,
    `insert into public.workspace_calculations (workspace_id, created_by, utility_id, state)
     select $1::uuid, $3::uuid, 'pipe-cutter', jsonb_build_object('n', g) from generate_series(1, $2::int) g`,
    [ws, count, U[who]],
  );
const sharedCount = async () =>
  Number((await as('pro', 'select count(*) as n from public.workspace_calculations where workspace_id = $1', [ws]))[0].n);

await join('member', await invite());
await fails('a free workspace is full at its member limit', async () => join('outsider', await invite()), /Workspace is full/);
await share('pro', 5);
check('a free workspace keeps its shared-history limit', (await sharedCount()) === 3);
check('the owner being pro does not upgrade the workspace',
  (await entitlements('pro')).workspaces[ws].plan === 'free');

await fails('a user plan cannot be attached to a workspace', () =>
  asService(`insert into public.subscriptions (workspace_id, plan_id, status) values ($1, 'pro', 'active')`, [ws]),
  /belongs to a user/);
await asService(`insert into public.subscriptions (workspace_id, plan_id, status) values ($1, 'team', 'active')`, [ws]);

check('members can read their workspace subscription',
  (await as('member', 'select plan_id from public.subscriptions where workspace_id = $1', [ws])).length === 1);
check('non-members cannot',
  (await as('outsider', 'select plan_id from public.subscriptions where workspace_id = $1', [ws])).length === 0);
check('a member inherits the workspace features', (await has('member', 'workspace.audit')) === true);
check('but not the owner\'s personal features', (await has('member', 'webstep.dfm')) === false);
check('a non-member has neither', (await has('outsider', 'workspace.audit')) === false);
const memberView = await entitlements('member');
check('the UI sees the workspace plan and its limits',
  memberView.plan === 'free' && memberView.workspaces[ws].plan === 'team' &&
  memberView.workspaces[ws].limits.workspace_members === 3);

await join('outsider', await invite());
check('a team workspace takes the extra member',
  (await as('outsider', 'select 1 from public.workspace_members where workspace_id = $1', [ws])).length === 3);
await share('pro', 5);
check('a team workspace keeps more shared history', (await sharedCount()) === 6);

// --- cleanup follows the subject ---------------------------------------------
await db.exec(`delete from auth.users where id = '${U.lapsed}'`);
check('deleting an account removes its subscriptions',
  (await asService('select 1 from public.subscriptions where user_id = $1', [U.lapsed])).length === 0);
await as('pro', 'select public.delete_workspace($1)', [ws]);
check('deleting a workspace removes its subscription',
  (await asService('select 1 from public.subscriptions where workspace_id = $1', [ws])).length === 0);

console.log(`entitlements: ${passed} checks passed`);
