-- Record of which version of the Terms of Service an account accepted, and when.
--
-- The sign-in modal states that continuing means agreeing to the terms. This
-- table is the evidence of that: one row per account and terms version, with a
-- server-side timestamp. It answers "did this user agree, and to which text?"
-- once paid plans are sold.
--
-- Rows are written only through accept_terms(), which takes the user from the
-- JWT and the time from the server, so a client can neither record acceptance
-- for someone else nor backdate it. Rows are never updated or deleted by API
-- roles; deleting the account removes them with it.
create table if not exists public.terms_acceptances (
  user_id uuid not null references auth.users(id) on delete cascade,
  -- The publication date of the accepted terms, e.g. '2026-12-31'. Matches
  -- LEGAL_TERMS_VERSION in src/shared/legal/termsAcceptance.ts.
  terms_version text not null check (terms_version ~ '^\d{4}-\d{2}-\d{2}$'),
  accepted_at timestamptz not null default now(),
  -- Interface language in which the notice was shown.
  locale text check (char_length(locale) <= 10),
  primary key (user_id, terms_version)
);

alter table public.terms_acceptances enable row level security;

revoke all on public.terms_acceptances from anon, authenticated;
grant select on public.terms_acceptances to authenticated;

drop policy if exists "Users can read their own terms acceptances" on public.terms_acceptances;
create policy "Users can read their own terms acceptances"
  on public.terms_acceptances
  for select
  to authenticated
  using (user_id = (select auth.uid()));

-- Records that the calling user accepted the given terms version. The first
-- acceptance of a version wins: repeating the call keeps the original
-- timestamp. Returns the time on record.
create or replace function public.accept_terms(p_version text, p_locale text default null)
  returns timestamptz
  language plpgsql
  security definer
  set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_accepted_at timestamptz;
begin
  if v_uid is null then
    raise exception 'not_authenticated' using errcode = '28000';
  end if;
  if p_version is null or p_version !~ '^\d{4}-\d{2}-\d{2}$' then
    raise exception 'invalid_terms_version' using errcode = '22023';
  end if;
  -- A version dated in the future cannot have been shown to anyone yet.
  if p_version::date > (now() at time zone 'utc')::date + 1 then
    raise exception 'invalid_terms_version' using errcode = '22023';
  end if;

  insert into public.terms_acceptances (user_id, terms_version, locale)
  values (v_uid, p_version, left(nullif(btrim(p_locale), ''), 10))
  on conflict (user_id, terms_version) do nothing;

  select accepted_at into v_accepted_at
  from public.terms_acceptances
  where user_id = v_uid and terms_version = p_version;

  return v_accepted_at;
end;
$$;

revoke execute on function public.accept_terms(text, text) from public, anon;
grant execute on function public.accept_terms(text, text) to authenticated;
