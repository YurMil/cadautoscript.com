// Self-service account deletion.
//
// Deletes the *calling* user's own auth.users row using the service role, which
// cascades (ON DELETE CASCADE on every FK) to remove their profile, comments,
// reactions, settings, analytics and focus data. The audit trail is written
// separately by the `request_account_deletion` RPC *before* this runs, so the
// record of the deletion survives the cascade.
//
// Billing: if the user is a Stripe customer, every subscription that could
// still charge them is cancelled first, and any checkout they left open is
// expired. If Stripe cannot confirm that, the account is NOT deleted: once the
// row is gone the user can no longer sign in to stop the charges themselves.
//
// Security: verify_jwt is enabled at the gateway, and we additionally resolve
// the user from the JWT here and delete ONLY that id. The request body is never
// trusted for the target, so this endpoint cannot be used to delete anyone else.
import {createClient, type SupabaseClient} from 'jsr:@supabase/supabase-js@2';
import {subscriptionsToCancel} from '../_shared/billing.ts';
import {stripe} from '../_shared/stripe.ts';

/** Stops everything at Stripe that could charge this user after they are gone. */
async function stopBilling(admin: SupabaseClient, userId: string): Promise<void> {
  const {data: customer, error} = await admin
    .from('billing_customers')
    .select('stripe_customer_id')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  // Never a customer: nothing at Stripe, and no Stripe key is needed.
  if (!customer?.stripe_customer_id) return;

  // A checkout left open in another tab could still be paid after deletion.
  const {data: checkouts, error: checkoutError} = await admin
    .from('billing_checkouts')
    .select('stripe_session_id')
    .eq('buyer_id', userId)
    .not('stripe_session_id', 'is', null);
  if (checkoutError) throw checkoutError;
  for (const checkout of checkouts ?? []) {
    const path = `checkout/sessions/${encodeURIComponent(checkout.stripe_session_id as string)}`;
    const session = await stripe<{status?: string}>('GET', path);
    if (session.status === 'open') await stripe('POST', `${path}/expire`);
  }

  // Listed after the sessions are closed, so a payment that has just gone
  // through is included.
  const list = await stripe<{data?: Array<{id?: unknown; status?: unknown}>; has_more?: boolean}>(
    'GET',
    'subscriptions',
    {customer: customer.stripe_customer_id, status: 'all', limit: 100},
  );
  if (list.has_more) throw new Error('more subscriptions than one page');
  for (const id of subscriptionsToCancel(list.data)) {
    await stripe('DELETE', `subscriptions/${encodeURIComponent(id)}`);
  }
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', {headers: corsHeaders});
  }

  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: {...corsHeaders, 'Content-Type': 'application/json'},
    });

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
    const anonKey = Deno.env.get('SUPABASE_ANON_KEY') ?? '';
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return json({error: 'Missing authorization header'}, 401);
    }

    // Resolve the caller from their JWT — this is the only id we will delete.
    const userClient = createClient(supabaseUrl, anonKey, {
      global: {headers: {Authorization: authHeader}},
      auth: {persistSession: false, autoRefreshToken: false},
    });
    const {
      data: {user},
      error: userError,
    } = await userClient.auth.getUser();

    if (userError || !user) {
      return json({error: 'Not authenticated'}, 401);
    }

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: {persistSession: false, autoRefreshToken: false},
    });

    try {
      await stopBilling(admin, user.id);
    } catch (err) {
      console.error('[account-self-delete] billing not stopped', err instanceof Error ? err.message : err);
      return json({error: 'billing_cancel_failed'}, 502);
    }

    const {error: deleteError} = await admin.auth.admin.deleteUser(user.id);
    if (deleteError) {
      console.error('[account-self-delete] deleteUser failed', deleteError.message);
      return json({error: 'Failed to delete account'}, 500);
    }

    return json({ok: true});
  } catch (err) {
    console.error('[account-self-delete] unexpected error', err);
    return json({error: 'Unexpected error'}, 500);
  }
});
