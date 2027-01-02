// Self-service account deletion.
//
// Deletes the *calling* user's own auth.users row using the service role, which
// cascades (ON DELETE CASCADE on every FK) to remove their profile, comments,
// reactions, settings, analytics and focus data. The audit trail is written
// separately by the `request_account_deletion` RPC *before* this runs, so the
// record of the deletion survives the cascade.
//
// Billing: every checkout the user started is closed first: an open session
// is expired and its reservation removed. If they are a Stripe customer, every
// subscription that could still charge them is then cancelled. If Stripe
// cannot confirm that, the account is NOT deleted: once the row is gone the
// user can no longer sign in to stop the charges themselves. A checkout that
// starts while this runs holds a reservation, and the users_guard_billing
// trigger then refuses the deletion.
//
// Security: verify_jwt is enabled at the gateway, and we additionally resolve
// the user from the JWT here and delete ONLY that id. The request body is never
// trusted for the target, so this endpoint cannot be used to delete anyone else.
import {createClient, type SupabaseClient} from 'jsr:@supabase/supabase-js@2';
import {isPendingHold, subscriptionsToCancel} from '../_shared/billing.ts';
import {stripe} from '../_shared/stripe.ts';

/** A checkout request in another tab is creating its session right now. */
class CheckoutPending extends Error {}

/** Stops everything at Stripe that could charge this user after they are gone. */
async function stopBilling(admin: SupabaseClient, userId: string): Promise<void> {
  // Checkouts first, and whether or not the user is a customer yet: a first
  // checkout creates the customer only moments before its session.
  const {data: checkouts, error: checkoutError} = await admin
    .from('billing_checkouts')
    .select('id, stripe_session_id, expires_at')
    .eq('buyer_id', userId);
  if (checkoutError) throw checkoutError;
  // Its reservation keeps the account from being deleted under it, so it
  // stays, and the user has to try again once that checkout can be expired.
  if ((checkouts ?? []).some((checkout) => isPendingHold(checkout))) throw new CheckoutPending();
  for (const checkout of checkouts ?? []) {
    if (checkout.stripe_session_id) {
      const path = `checkout/sessions/${encodeURIComponent(checkout.stripe_session_id as string)}`;
      const session = await stripe<{status?: string}>('GET', path);
      if (session.status === 'open') await stripe('POST', `${path}/expire`);
    }
    // Matched on the session as read above: a reservation that has changed
    // since then stays, and the deletion is refused until the next attempt.
    const release = admin.from('billing_checkouts').delete().eq('id', checkout.id as string);
    const {error: releaseError} = await (checkout.stripe_session_id
      ? release.eq('stripe_session_id', checkout.stripe_session_id as string)
      : release.is('stripe_session_id', null));
    if (releaseError) throw releaseError;
  }

  const {data: customer, error} = await admin
    .from('billing_customers')
    .select('stripe_customer_id')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  // Never a customer: nothing more at Stripe.
  if (!customer?.stripe_customer_id) return;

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
      if (err instanceof CheckoutPending) return json({error: 'checkout_in_progress'}, 409);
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
