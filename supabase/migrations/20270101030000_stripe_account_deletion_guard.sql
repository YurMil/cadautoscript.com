-- An account cannot be deleted while a checkout started from it is still
-- reserved. Deleting the user cascades away the reservation, but Stripe knows
-- nothing of that: a Checkout session that is open, or that a request in
-- another tab is creating at this very moment, could still be paid, for an
-- account that can no longer sign in to cancel.
--
-- The account-self-delete Edge Function clears the way first: it expires the
-- sessions and removes the reservations. This trigger is what makes that safe
-- against a checkout started while it runs: such a checkout holds a
-- reservation, and the deletion is refused until it is gone.
create or replace function public.guard_user_billing()
  returns trigger
  language plpgsql
  security definer
  set search_path = ''
as $$
begin
  if exists (
    select 1
    from public.billing_checkouts c
    where (c.buyer_id = old.id or c.user_id = old.id)
      -- A request that never reached Stripe and has lapsed holds nothing.
      and not (c.stripe_session_id is null and c.expires_at <= now())
  ) then
    raise exception 'account_has_billing' using errcode = 'P0001';
  end if;
  return old;
end;
$$;

revoke execute on function public.guard_user_billing() from public, anon, authenticated;

create or replace trigger users_guard_billing
  before delete on auth.users
  for each row execute function public.guard_user_billing();
