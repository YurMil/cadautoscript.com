-- Stripe billing: who is which Stripe customer, and how a Stripe subscription
-- is written into public.subscriptions.
--
-- Nothing here is reachable from the browser. The Edge Functions under
-- supabase/functions/stripe-* run as service_role; API roles get no privileges
-- on the table or the functions below.

-- One Stripe customer per account. Checkout reuses it, and the customer portal
-- is opened for it. A team plan is bought by a person for a workspace, so the
-- customer is still the buyer's.
create table if not exists public.billing_customers (
  user_id uuid primary key references auth.users(id) on delete cascade,
  stripe_customer_id text not null unique check (stripe_customer_id ~ '^cus_[A-Za-z0-9]+$'),
  created_at timestamptz not null default now()
);

alter table public.billing_customers enable row level security;
revoke all on public.billing_customers from public, anon, authenticated;

-- A Stripe subscription maps to exactly one row, so the webhook can upsert.
create unique index if not exists subscriptions_stripe_subscription_uidx
  on public.subscriptions (provider_subscription_id)
  where provider = 'stripe';

-- Writes the current state of a Stripe subscription. The webhook always passes
-- the state it has just read from Stripe, not the event payload, so the call is
-- idempotent and the order in which events arrive does not matter.
--
-- The subject (user or workspace) is fixed when the row is first written; later
-- calls update plan, status and period only. guard_subscription() still checks
-- that the plan fits the subject.
create or replace function public.apply_stripe_subscription(
  p_subscription_id text,
  p_customer_id text,
  p_plan_id text,
  p_status text,
  p_current_period_end timestamptz,
  p_cancel_at_period_end boolean,
  p_user_id uuid default null,
  p_workspace_id uuid default null
)
  returns uuid
  language plpgsql
  security definer
  set search_path = ''
as $$
declare
  v_id uuid;
begin
  if p_subscription_id is null or p_subscription_id !~ '^sub_[A-Za-z0-9]+$' then
    raise exception 'invalid_subscription_id' using errcode = '22023';
  end if;

  update public.subscriptions
  set plan_id = p_plan_id,
      status = p_status,
      current_period_end = p_current_period_end,
      cancel_at_period_end = coalesce(p_cancel_at_period_end, false),
      provider_customer_id = p_customer_id
  where provider = 'stripe' and provider_subscription_id = p_subscription_id
  returning id into v_id;

  if v_id is not null then
    return v_id;
  end if;

  if num_nonnulls(p_user_id, p_workspace_id) <> 1 then
    raise exception 'subscription_subject_missing' using errcode = '22023';
  end if;

  insert into public.subscriptions (
    user_id, workspace_id, plan_id, status, current_period_end,
    cancel_at_period_end, provider, provider_customer_id, provider_subscription_id
  )
  values (
    p_user_id, p_workspace_id, p_plan_id, p_status, p_current_period_end,
    coalesce(p_cancel_at_period_end, false), 'stripe', p_customer_id, p_subscription_id
  )
  on conflict (provider_subscription_id) where provider = 'stripe'
  do update set
    plan_id = excluded.plan_id,
    status = excluded.status,
    current_period_end = excluded.current_period_end,
    cancel_at_period_end = excluded.cancel_at_period_end,
    provider_customer_id = excluded.provider_customer_id
  returning id into v_id;

  return v_id;
end;
$$;

revoke execute on function public.apply_stripe_subscription(
  text, text, text, text, timestamptz, boolean, uuid, uuid
) from public, anon, authenticated;
grant execute on function public.apply_stripe_subscription(
  text, text, text, text, timestamptz, boolean, uuid, uuid
) to service_role;

-- Does this subject already have a Stripe subscription that is not finished?
-- Checkout refuses a second one and sends the buyer to the portal instead.
create or replace function public.has_open_stripe_subscription(
  p_user_id uuid default null,
  p_workspace_id uuid default null
)
  returns boolean
  language sql
  stable
  security definer
  set search_path = ''
as $$
  select exists (
    select 1
    from public.subscriptions s
    where s.provider = 'stripe'
      and s.status not in ('canceled', 'incomplete_expired')
      and (
        (p_user_id is not null and s.user_id = p_user_id)
        or (p_workspace_id is not null and s.workspace_id = p_workspace_id)
      )
  );
$$;

revoke execute on function public.has_open_stripe_subscription(uuid, uuid) from public, anon, authenticated;
grant execute on function public.has_open_stripe_subscription(uuid, uuid) to service_role;
