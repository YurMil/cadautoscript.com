// Behavioural checks for
// supabase/migrations/20261231010000_create_terms_acceptances.sql
// on a real Postgres (PGlite, in-process WASM) with a minimal Supabase scaffold.
//
// Run with: pnpm test:db
import {PGlite} from '@electric-sql/pglite';
import fs from 'node:fs';
import assert from 'node:assert/strict';

const migration = fs.readFileSync(
  new URL('../migrations/20261231010000_create_terms_acceptances.sql', import.meta.url),
  'utf8',
);
const db = new PGlite();

await db.exec(`
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;
  create schema auth;
  create table auth.users (id uuid primary key, email text);
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  grant usage on schema auth to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;
  grant usage on schema public to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
  alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
`);
await db.exec(migration);
// Applying it twice must be harmless.
await db.exec(migration);

const U = {
  alice: '00000000-0000-4000-8000-00000000000a',
  bob: '00000000-0000-4000-8000-00000000000b',
};
await db.exec(
  `insert into auth.users (id, email) values ('${U.alice}', 'a@example.com'), ('${U.bob}', 'b@example.com');`,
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
const check = (label, cond) => {
  assert.ok(cond, label);
  passed += 1;
};
const fails = async (label, run, pattern) => {
  await assert.rejects(run, pattern, label);
  passed += 1;
};
const accept = (who, version, locale = null) =>
  as(who, 'select public.accept_terms($1, $2) as at', [version, locale]);
const V = '2026-12-31';

// Recording
const first = (await accept('alice', V, 'ru'))[0].at;
check('accept_terms returns the time on record', first instanceof Date);
let rows = await as('alice', 'select * from public.terms_acceptances');
check('one row is stored for the caller', rows.length === 1 && rows[0].user_id === U.alice);
check('version and locale are stored', rows[0].terms_version === V && rows[0].locale === 'ru');

// Idempotence: the first acceptance wins.
await db.exec(`update public.terms_acceptances set accepted_at = '2026-01-01T00:00:00Z'`);
const again = (await accept('alice', V, 'de'))[0].at;
check('repeating keeps the original timestamp', again.toISOString() === '2026-01-01T00:00:00.000Z');
rows = await as('alice', 'select * from public.terms_acceptances');
check('repeating adds no row and keeps the locale', rows.length === 1 && rows[0].locale === 'ru');

// A later version is a separate record.
await db.exec(`select set_config('request.jwt.claim.sub', '', false)`);
await accept('alice', '2026-06-01');
rows = await as('alice', 'select terms_version from public.terms_acceptances order by 1');
check('each version gets its own row', rows.map((r) => r.terms_version).join() === `2026-06-01,${V}`);

// Isolation
check('another user sees nothing', (await as('bob', 'select * from public.terms_acceptances')).length === 0);
await accept('bob', V, '  ');
rows = await as('bob', 'select * from public.terms_acceptances');
check('bob gets his own row, blank locale stored as null', rows.length === 1 && rows[0].locale === null);
check('alice still sees only hers', (await as('alice', 'select * from public.terms_acceptances')).length === 2);

// Validation
await fails('anonymous callers cannot execute', () => accept(null, V), /permission denied/);
await fails('malformed version is rejected', () => accept('alice', 'v1'), /invalid_terms_version/);
await fails('null version is rejected', () => accept('alice', null), /invalid_terms_version/);
await fails('impossible date is rejected', () => accept('alice', '2026-13-40'), /date|invalid/i);
await fails('future version is rejected', () => accept('alice', '2999-01-01'), /invalid_terms_version/);
const long = (await accept('bob', '2026-06-01', 'x'.repeat(40)))[0].at;
rows = await as('bob', `select locale from public.terms_acceptances where terms_version = '2026-06-01'`);
check('over-long locale is truncated, not rejected', long instanceof Date && rows[0].locale.length === 10);

// No direct writes: the timestamp and the user cannot be forged.
await fails(
  'direct insert is denied',
  () => as('alice', `insert into public.terms_acceptances (user_id, terms_version) values ('${U.alice}', '2025-01-01')`),
  /permission denied/,
);
await fails(
  'direct update is denied',
  () => as('alice', `update public.terms_acceptances set accepted_at = now()`),
  /permission denied/,
);
await fails(
  'direct delete is denied',
  () => as('alice', `delete from public.terms_acceptances`),
  /permission denied/,
);
await fails('anon cannot read', () => as(null, 'select * from public.terms_acceptances'), /permission denied/);

// Account deletion takes the record with it.
await db.exec(`delete from auth.users where id = '${U.bob}'`);
const left = (await db.query('select count(*)::int as n from public.terms_acceptances where user_id = $1', [U.bob])).rows[0].n;
check('deleting the account removes its acceptances', left === 0);

console.log(`terms-acceptance: ${passed} checks passed`);
