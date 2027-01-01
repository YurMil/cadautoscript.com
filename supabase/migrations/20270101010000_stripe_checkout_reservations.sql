-- Stripe billing, second part: one checkout at a time per billing subject, and
-- a way for the pricing page to know that the caller has a billing account.

-- The stripe-* Edge Functions run as service_role. Say so explicitly instead of
-- relying on the project's default privileges.
grant select, insert, update, delete on public.billing_customers to service_role;

-- A checkout that has been started for a subject (a user, or a workspace) and
-- is not finished. While the row exists no second Checkout session is created
-- for the same subject, so two sessions cannot both be paid.
--
-- A row without a Stripe session is a request that is still creating one; it
-- lapses on its own at expires_at. A row with a session is only removed after
-- asking Stripe what became of that session: stripe-checkout does that for an
-- open or expired one, stripe-webhook once the subscription is written.
create table if not exists public.billing_checkouts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  workspace_id uuid references public.workspaces(id) on delete cascade,
  -- Who is paying. For a team plan that is the workspace owner who started it.
  buyer_id uuid not null references auth.users(id) on delete cascade,
  plan_id text not null references public.plans(id) on delete cascade,
  billing_interval text not null check (billing_interval in ('month', 'year')),
  stripe_session_id text unique check (stripe_session_id ~ '^cs_[A-Za-z0-9_]+$'),
  expires_at timestamptz not null,
  created_at timestamptz not null default now(),
  constraint billing_checkouts_one_subject check (num_nonnulls(user_id, workspace_id) = 1)
);

create unique index if not exists billing_checkouts_user_uidx
  on public.billing_checkouts (user_id) where user_id is not null;
create unique index if not exists billing_checkouts_workspace_uidx
  on public.billing_checkouts (workspace_id) where workspace_id is not null;
create index if not exists billing_checkouts_buyer_idx on public.billing_checkouts (buyer_id);

alter table public.billing_checkouts enable row level security;
revoke all on public.billing_checkouts from public, anon, authenticated;
grant select, insert, update, delete on public.billing_checkouts to service_role;

-- Reserves the subject for a new checkout, atomically. Returns
--   {"claimed": true,  "id": ...}                    the caller may create a session
--   {"claimed": false, "id": ..., "buyer_id": ...,   somebody holds it; the caller
--    "plan_id": ..., "interval": ..., "session_id"}  decides what to do about it
create or replace function public.claim_stripe_checkout(
  p_buyer_id uuid,
  p_plan_id text,
  p_interval text,
  p_user_id uuid default null,
  p_workspace_id uuid default null,
  p_hold_seconds integer default 120
)
  returns jsonb
  language plpgsql
  security definer
  set search_path = ''
as $$
declare
  v_id uuid;
  v_row public.billing_checkouts%rowtype;
begin
  if num_nonnulls(p_user_id, p_workspace_id) <> 1 then
    raise exception 'checkout_subject_missing' using errcode = '22023';
  end if;

  -- A request that never got as far as a Stripe session holds nothing.
  delete from public.billing_checkouts c
  where (c.user_id = p_user_id or c.workspace_id = p_workspace_id)
    and c.stripe_session_id is null
    and c.expires_at <= now();

  insert into public.billing_checkouts (user_id, workspace_id, buyer_id, plan_id, billing_interval, expires_at)
  values (
    p_user_id, p_workspace_id, p_buyer_id, p_plan_id, p_interval,
    now() + make_interval(secs => greatest(coalesce(p_hold_seconds, 120), 1))
  )
  on conflict do nothing
  returning id into v_id;

  if v_id is not null then
    return jsonb_build_object('claimed', true, 'id', v_id);
  end if;

  select * into v_row
  from public.billing_checkouts c
  where c.user_id = p_user_id or c.workspace_id = p_workspace_id;

  return jsonb_build_object(
    'claimed', false,
    'id', v_row.id,
    'buyer_id', v_row.buyer_id,
    'plan_id', v_row.plan_id,
    'interval', v_row.billing_interval,
    'session_id', v_row.stripe_session_id
  );
end;
$$;

revoke execute on function public.claim_stripe_checkout(uuid, text, text, uuid, uuid, integer)
  from public, anon, authenticated;
grant execute on function public.claim_stripe_checkout(uuid, text, text, uuid, uuid, integer) to service_role;

-- Has the caller ever been set up as a Stripe customer? The pricing page shows
-- "Manage subscription" on this, not on a subscription that currently grants
-- access, so a customer whose subscription is unpaid, paused or incomplete can
-- still reach the billing portal to fix the card or cancel.
create or replace function public.has_billing_account()
  returns boolean
  language sql
  stable
  security definer
  set search_path = ''
as $$
  select exists (
    select 1 from public.billing_customers b where b.user_id = (select auth.uid())
  );
$$;

revoke execute on function public.has_billing_account() from public, anon;
grant execute on function public.has_billing_account() to authenticated, service_role;
