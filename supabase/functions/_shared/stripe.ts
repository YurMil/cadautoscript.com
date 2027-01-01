// Deno-side helpers for the stripe-* Edge Functions.
import {createClient, type SupabaseClient, type User} from 'jsr:@supabase/supabase-js@2';
import {toForm} from './billing.ts';

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};

export const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {...corsHeaders, 'Content-Type': 'application/json', ...extra},
  });

const STRIPE_TIMEOUT_MS = 10_000;

export class StripeError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** Calls the Stripe REST API with the secret key. Never logs the key or the body sent. */
export async function stripe<T = Record<string, unknown>>(
  method: 'GET' | 'POST' | 'DELETE',
  path: string,
  params: Record<string, unknown> = {},
  idempotencyKey?: string,
): Promise<T> {
  const secretKey = Deno.env.get('STRIPE_SECRET_KEY') ?? '';
  if (!secretKey) throw new StripeError(500, 'STRIPE_SECRET_KEY is not set');
  const form = toForm(params);
  const url = `https://api.stripe.com/v1/${path}${method !== 'POST' && [...form].length ? `?${form}` : ''}`;
  const response = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${secretKey}`,
      ...(method === 'POST' ? {'Content-Type': 'application/x-www-form-urlencoded'} : {}),
      ...(idempotencyKey ? {'Idempotency-Key': idempotencyKey} : {}),
    },
    body: method === 'POST' ? form : undefined,
    signal: AbortSignal.timeout(STRIPE_TIMEOUT_MS),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = (body as {error?: {message?: string}}).error?.message ?? `Stripe ${path} failed`;
    throw new StripeError(response.status, message);
  }
  return body as T;
}

export function adminClient(): SupabaseClient {
  return createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '', {
    auth: {persistSession: false, autoRefreshToken: false},
  });
}

/** Resolves the caller from their JWT. The request body is never trusted for identity. */
export async function getCaller(req: Request): Promise<{user: User; client: SupabaseClient} | null> {
  const authHeader = req.headers.get('Authorization');
  if (!authHeader) return null;
  const client = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_ANON_KEY') ?? '', {
    global: {headers: {Authorization: authHeader}},
    auth: {persistSession: false, autoRefreshToken: false},
  });
  const {data, error} = await client.auth.getUser();
  if (error || !data.user) return null;
  return {user: data.user, client};
}

const LOCALES = new Set(['ru', 'ua', 'de', 'es', 'et']);

/**
 * Where Stripe sends the buyer back. The origin comes from configuration, not
 * from the request, so a caller cannot turn checkout into an open redirect.
 */
export function siteUrl(path: string, locale?: unknown): string {
  const origin = (Deno.env.get('SITE_URL') ?? 'https://cadautoscript.com').replace(/\/$/, '');
  const prefix = typeof locale === 'string' && LOCALES.has(locale) ? `/${locale}` : '';
  return `${origin}${prefix}${path}`;
}
