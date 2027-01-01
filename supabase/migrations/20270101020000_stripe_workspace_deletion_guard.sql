-- A workspace cannot be deleted while something at Stripe can still charge for
-- it. Deleting it cascades away its subscription row and its checkout
-- reservation, but Stripe knows nothing of that: the subscription would keep
-- renewing, and an open Checkout session could still be paid, for a workspace
-- that no longer exists.
--
-- The stripe-release Edge Function clears the way: it expires the session and
-- cancels the subscription at Stripe, then records that here. The site calls it
-- when delete_workspace() is refused with workspace_has_billing, and retries.
create or replace function public.guard_workspace_billing()
  returns trigger
  language plpgsql
  security definer
  set search_path = ''
as $$
begin
  if exists (
    select 1
    from public.subscriptions s
    where s.workspace_id = old.id
      and s.provider = 'stripe'
      and s.status not in ('canceled', 'incomplete_expired')
  ) or exists (
    select 1
    from public.billing_checkouts c
    where c.workspace_id = old.id
      -- A request that never reached Stripe and has lapsed holds nothing.
      and not (c.stripe_session_id is null and c.expires_at <= now())
  ) then
    raise exception 'workspace_has_billing' using errcode = 'P0001';
  end if;
  return old;
end;
$$;

revoke execute on function public.guard_workspace_billing() from public, anon, authenticated;

drop trigger if exists workspaces_guard_billing on public.workspaces;
create trigger workspaces_guard_billing
  before delete on public.workspaces
  for each row execute function public.guard_workspace_billing();
