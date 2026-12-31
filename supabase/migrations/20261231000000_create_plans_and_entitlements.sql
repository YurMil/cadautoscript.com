-- Plans, subscriptions and entitlements.
--
-- Groundwork for paid tiers. It answers two questions on the server, where a
-- client cannot lie about the answer:
--
--   * which plan does this user / workspace have right now?
--   * what does that plan allow — numeric limits and named features?
--
-- Nothing here talks to a payment provider. `subscriptions` is a mirror that a
-- trusted writer keeps up to date (the payment webhook running as
-- service_role, or an admin in the dashboard for complimentary access). API
-- roles can read their own rows and can never write.
--
-- Behaviour for everyone on the free plan is unchanged: the limits that used
-- to be constants in SQL functions are seeded here with the same values.

-- ---------------------------------------------------------------------------
-- Catalogue: plans, their limits, their features
-- ---------------------------------------------------------------------------

create table if not exists public.plans (
  id text primary key check (id ~ '^[a-z][a-z0-9_]{0,39}$'),
  name text not null check (char_length(name) between 1 and 60),
  -- Who can hold the plan. 'any' is reserved for the free plan, which is what
  -- every user and every workspace has when no subscription applies.
  scope text not null check (scope in ('any', 'user', 'workspace')),
  -- Higher wins when a subject holds several live subscriptions.
  rank integer not null default 0,
  -- Shown on the pricing page. Plans that are not for sale yet stay false.
  is_public boolean not null default false,
  created_at timestamptz not null default now()
);

-- A numeric allowance, e.g. how many saved calculations are kept. A plan that
-- has no row for a key inherits the free plan's value.
create table if not exists public.plan_limits (
  plan_id text not null references public.plans(id) on delete cascade,
  limit_key text not null check (limit_key ~ '^[a-z][a-z0-9_]{0,59}$'),
  value integer not null check (value >= 0),
  primary key (plan_id, limit_key)
);

-- A named capability, e.g. 'webstep.dfm'. Features are listed per plan and are
-- not inherited: a plan grants exactly the rows it has.
create table if not exists public.plan_features (
  plan_id text not null references public.plans(id) on delete cascade,
  feature_key text not null check (feature_key ~ '^[a-z][a-z0-9_.-]{0,79}$'),
  primary key (plan_id, feature_key)
);

alter table public.plans enable row level security;
alter table public.plan_limits enable row level security;
alter table public.plan_features enable row level security;

-- The catalogue is public information (it is what a pricing page shows).
drop policy if exists "Plans are public" on public.plans;
create policy "Plans are public" on public.plans
  for select to anon, authenticated using (true);

drop policy if exists "Plan limits are public" on public.plan_limits;
create policy "Plan limits are public" on public.plan_limits
  for select to anon, authenticated using (true);

drop policy if exists "Plan features are public" on public.plan_features;
create policy "Plan features are public" on public.plan_features
  for select to anon, authenticated using (true);

revoke all on public.plans from public, anon, authenticated;
revoke all on public.plan_limits from public, anon, authenticated;
revoke all on public.plan_features from public, anon, authenticated;
grant select on public.plans to anon, authenticated;
grant select on public.plan_limits to anon, authenticated;
grant select on public.plan_features to anon, authenticated;

-- Seed. The free values are the constants this migration removes from the
-- functions below. The paid plans are placeholders to make the mechanism
-- testable: they are not public, and their numbers are a starting point to be
-- set before anything is sold.
insert into public.plans (id, name, scope, rank, is_public) values
  ('free', 'Free', 'any', 0, true),
  ('pro', 'Pro', 'user', 10, false),
  ('team', 'Team', 'workspace', 10, false)
on conflict (id) do nothing;

insert into public.plan_limits (plan_id, limit_key, value) values
  ('free', 'calculation_history_entries', 50),
  ('free', 'owned_workspaces', 10),
  ('free', 'workspace_calculation_entries', 200),
  ('free', 'workspace_members', 25),
  ('pro', 'calculation_history_entries', 1000),
  ('pro', 'owned_workspaces', 25),
  ('team', 'workspace_calculation_entries', 5000),
  ('team', 'workspace_members', 100)
on conflict (plan_id, limit_key) do nothing;

-- ---------------------------------------------------------------------------
-- Subscriptions
-- ---------------------------------------------------------------------------

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  -- Exactly one subject: a person or a workspace.
  user_id uuid references auth.users(id) on delete cascade,
  workspace_id uuid references public.workspaces(id) on delete cascade,
  plan_id text not null references public.plans(id),
  -- Mirrors the payment provider's vocabulary so a webhook can copy it as is.
  status text not null check (status in (
    'trialing', 'active', 'past_due', 'paused',
    'canceled', 'unpaid', 'incomplete', 'incomplete_expired'
  )),
  -- When the paid period ends. Null means open-ended (complimentary access).
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  -- 'manual' is access granted by an admin, with no payment behind it.
  provider text not null default 'manual' check (provider in ('manual', 'stripe')),
  provider_customer_id text check (char_length(provider_customer_id) <= 255),
  provider_subscription_id text check (char_length(provider_subscription_id) <= 255),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint subscriptions_one_subject check (num_nonnulls(user_id, workspace_id) = 1)
);

create index if not exists subscriptions_user_idx
  on public.subscriptions (user_id) where user_id is not null;
create index if not exists subscriptions_workspace_idx
  on public.subscriptions (workspace_id) where workspace_id is not null;
-- A provider event must always land on the same row, so replays are harmless.
create unique index if not exists subscriptions_provider_subscription_key
  on public.subscriptions (provider, provider_subscription_id)
  where provider_subscription_id is not null;

create or replace function public.guard_subscription()
returns trigger
language plpgsql
set search_path to 'public'
as $$
declare
  v_scope text;
begin
  select scope into v_scope from public.plans where id = new.plan_id;

  if v_scope = 'any' then
    raise exception 'The % plan is the default and cannot be subscribed to', new.plan_id;
  elsif v_scope = 'user' and new.user_id is null then
    raise exception 'The % plan belongs to a user, not a workspace', new.plan_id;
  elsif v_scope = 'workspace' and new.workspace_id is null then
    raise exception 'The % plan belongs to a workspace, not a user', new.plan_id;
  end if;

  new.updated_at := now();
  return new;
end;
$$;

revoke execute on function public.guard_subscription() from public, anon, authenticated;

drop trigger if exists guard_subscription_trigger on public.subscriptions;
create trigger guard_subscription_trigger
  before insert or update on public.subscriptions
  for each row execute function public.guard_subscription();

-- public.is_admin() predates the migration history (see
-- 20260613000001_add_admin_utility_usage_fn.sql). Create a deny-all stub only
-- when it is missing, so a database built from scratch still loads this file.
do $$
begin
  if not exists (
    select 1
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname = 'is_admin'
  ) then
    create function public.is_admin()
      returns boolean
      language sql
      stable
      as 'select false';
  end if;
end $$;

alter table public.subscriptions enable row level security;

drop policy if exists "Users can read their own subscriptions" on public.subscriptions;
create policy "Users can read their own subscriptions" on public.subscriptions
  for select to authenticated
  using (user_id = auth.uid());

drop policy if exists "Members can read their workspace subscriptions" on public.subscriptions;
create policy "Members can read their workspace subscriptions" on public.subscriptions
  for select to authenticated
  using (workspace_id is not null and public.is_workspace_member(workspace_id));

drop policy if exists "Admins can read all subscriptions" on public.subscriptions;
create policy "Admins can read all subscriptions" on public.subscriptions
  for select to authenticated
  using (public.is_admin());

-- Read-only for API roles, and without the provider identifiers: the browser
-- has no use for them. Writes come from service_role, which bypasses RLS.
revoke all on public.subscriptions from public, anon, authenticated;
grant select (
  id, user_id, workspace_id, plan_id, status,
  current_period_end, cancel_at_period_end, created_at, updated_at
) on public.subscriptions to authenticated;

-- ---------------------------------------------------------------------------
-- Resolution: subject -> plan -> limit / feature
-- ---------------------------------------------------------------------------

-- A subscription counts while it is trialing, active or past_due (the provider
-- is still retrying the charge) and its period has not run out. Everything
-- else — canceled, unpaid, paused, incomplete — falls back to the free plan.
create or replace function public.subscription_is_live(p_status text, p_period_end timestamptz)
returns boolean
language sql
stable
set search_path to 'public'
as $$
  select p_status in ('trialing', 'active', 'past_due')
    and (p_period_end is null or p_period_end > now());
$$;

create or replace function public.effective_user_plan(p_user uuid)
returns text
language sql
stable
security definer
set search_path to 'public'
as $$
  select coalesce(
    (
      select s.plan_id
      from public.subscriptions s
      join public.plans p on p.id = s.plan_id
      where s.user_id = p_user
        and public.subscription_is_live(s.status, s.current_period_end)
      order by p.rank desc, s.created_at desc
      limit 1
    ),
    'free'
  );
$$;

create or replace function public.effective_workspace_plan(p_workspace uuid)
returns text
language sql
stable
security definer
set search_path to 'public'
as $$
  select coalesce(
    (
      select s.plan_id
      from public.subscriptions s
      join public.plans p on p.id = s.plan_id
      where s.workspace_id = p_workspace
        and public.subscription_is_live(s.status, s.current_period_end)
      order by p.rank desc, s.created_at desc
      limit 1
    ),
    'free'
  );
$$;

-- The plan's own value, else the free plan's, else the caller's default. The
-- default keeps a write path working even if a catalogue row goes missing.
create or replace function public.plan_limit(p_plan text, p_key text, p_default integer)
returns integer
language sql
stable
security definer
set search_path to 'public'
as $$
  select coalesce(
    (select value from public.plan_limits where plan_id = p_plan and limit_key = p_key),
    (select value from public.plan_limits where plan_id = 'free' and limit_key = p_key),
    p_default
  );
$$;

-- These take an arbitrary subject, so they would let any caller look up
-- someone else's plan. They are for the functions in this schema only.
revoke execute on function public.subscription_is_live(text, timestamptz) from public, anon, authenticated;
revoke execute on function public.effective_user_plan(uuid) from public, anon, authenticated;
revoke execute on function public.effective_workspace_plan(uuid) from public, anon, authenticated;
revoke execute on function public.plan_limit(text, text, integer) from public, anon, authenticated;

-- Does the caller have this feature — through their own plan, or through the
-- plan of a workspace they belong to? This is the check to use in RLS policies
-- and in server code that hands out paid assets.
create or replace function public.has_entitlement(p_feature text)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
  select auth.uid() is not null and exists (
    select 1
    from public.plan_features f
    where f.feature_key = p_feature
      and (
        f.plan_id = public.effective_user_plan(auth.uid())
        or f.plan_id in (
          select public.effective_workspace_plan(m.workspace_id)
          from public.workspace_members m
          where m.user_id = auth.uid()
        )
      )
  );
$$;

-- Everything the client needs to draw the right interface for the caller, in
-- one round trip. This is a convenience for the UI, not an access check: the
-- browser can ignore it, so anything that matters is enforced where the data
-- or the asset is served.
create or replace function public.my_entitlements()
returns jsonb
language sql
stable
security definer
set search_path to 'public'
as $$
  with me as (
    select public.effective_user_plan(auth.uid()) as plan_id
  ),
  my_workspaces as (
    select m.workspace_id, public.effective_workspace_plan(m.workspace_id) as plan_id
    from public.workspace_members m
    where m.user_id = auth.uid()
  ),
  limit_keys as (
    select distinct limit_key from public.plan_limits
  )
  select jsonb_build_object(
    'plan', (select plan_id from me),
    'limits', coalesce(
      (
        select jsonb_object_agg(k.limit_key, public.plan_limit((select plan_id from me), k.limit_key, 0))
        from limit_keys k
      ),
      '{}'::jsonb
    ),
    'features', coalesce(
      (
        select jsonb_agg(distinct f.feature_key)
        from public.plan_features f
        where auth.uid() is not null
          and (
            f.plan_id = (select plan_id from me)
            or f.plan_id in (select plan_id from my_workspaces)
          )
      ),
      '[]'::jsonb
    ),
    'workspaces', coalesce(
      (
        select jsonb_object_agg(
          w.workspace_id::text,
          jsonb_build_object(
            'plan', w.plan_id,
            'limits', (
              select jsonb_object_agg(k.limit_key, public.plan_limit(w.plan_id, k.limit_key, 0))
              from limit_keys k
            )
          )
        )
        from my_workspaces w
      ),
      '{}'::jsonb
    )
  );
$$;

revoke execute on function public.has_entitlement(text) from public;
revoke execute on function public.my_entitlements() from public;
grant execute on function public.has_entitlement(text) to anon, authenticated;
grant execute on function public.my_entitlements() to anon, authenticated;

-- ---------------------------------------------------------------------------
-- Limits that used to be constants
-- ---------------------------------------------------------------------------
-- The bodies below are the ones from 20260723000000 and 20260915000000 with the
-- constant replaced by a plan lookup; `create or replace` keeps their grants
-- and triggers. The cap on active invites stays a constant: it is an abuse
-- guard, not something a plan sells.
--
-- Note on downgrades: history is trimmed oldest-first on the next save, so a
-- subject whose plan drops loses the entries above the lower limit at that
-- point, not at the moment the subscription ends.

create or replace function public.trim_calculation_history()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  max_entries integer := public.plan_limit(
    public.effective_user_plan(new.user_id), 'calculation_history_entries', 50);
begin
  delete from public.user_calculation_history
  where user_id = new.user_id
    and id not in (
      select id
      from public.user_calculation_history
      where user_id = new.user_id
      order by created_at desc
      limit max_entries
    );
  return null;
end;
$$;

create or replace function public.trim_workspace_calculations()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  max_entries integer := public.plan_limit(
    public.effective_workspace_plan(new.workspace_id), 'workspace_calculation_entries', 200);
begin
  delete from public.workspace_calculations
  where workspace_id = new.workspace_id
    and id not in (
      select id
      from public.workspace_calculations
      where workspace_id = new.workspace_id
      order by created_at desc
      limit max_entries
    );
  return null;
end;
$$;

create or replace function public.create_workspace(p_name text)
returns uuid
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  v_uid uuid := auth.uid();
  v_workspace uuid;
  max_owned integer;
begin
  if v_uid is null then
    raise exception 'Not authenticated';
  end if;

  max_owned := public.plan_limit(public.effective_user_plan(v_uid), 'owned_workspaces', 10);

  if (select count(*) from public.workspace_members where user_id = v_uid and role = 'owner') >= max_owned then
    raise exception 'Workspace limit reached';
  end if;

  insert into public.workspaces (name, created_by)
  values (btrim(p_name), v_uid)
  returning id into v_workspace;

  insert into public.workspace_members (workspace_id, user_id, role, display_name)
  values (v_workspace, v_uid, 'owner', coalesce(public.workspace_display_name(v_uid), 'Member'));

  return v_workspace;
end;
$$;

create or replace function public.accept_workspace_invite(p_code text)
returns uuid
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  v_uid uuid := auth.uid();
  v_workspace uuid;
  max_members integer;
begin
  if v_uid is null then
    raise exception 'Not authenticated';
  end if;

  select i.workspace_id into v_workspace
  from public.workspace_invites i
  where i.code_hash = encode(sha256(convert_to(coalesce(p_code, ''), 'UTF8')), 'hex')
    and i.revoked_at is null
    and i.expires_at > now();

  if v_workspace is null then
    raise exception 'Invite is invalid or has expired';
  end if;

  if exists (
    select 1 from public.workspace_members
    where workspace_id = v_workspace and user_id = v_uid
  ) then
    return v_workspace;
  end if;

  max_members := public.plan_limit(
    public.effective_workspace_plan(v_workspace), 'workspace_members', 25);

  if (select count(*) from public.workspace_members where workspace_id = v_workspace) >= max_members then
    raise exception 'Workspace is full';
  end if;

  insert into public.workspace_members (workspace_id, user_id, role, display_name)
  values (v_workspace, v_uid, 'member', coalesce(public.workspace_display_name(v_uid), 'Member'));

  return v_workspace;
end;
$$;
