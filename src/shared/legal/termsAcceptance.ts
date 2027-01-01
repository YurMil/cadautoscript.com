import {supabase} from '@site/src/lib/supabaseClient';
import {logger} from '@site/src/lib/logger';

/**
 * Version of the Terms of Service currently published under /legal/terms/,
 * as its publication date. Bump it whenever the terms change in substance:
 * the next sign-in then records acceptance of the new version.
 */
export const LEGAL_TERMS_VERSION = '2026-12-31';

const STORAGE_KEY = 'legal:pendingTermsAcceptance';
/** A sign-in round trip takes seconds; an older marker belongs to an abandoned attempt. */
const MAX_AGE_MS = 60 * 60 * 1000;

type Pending = {version: string; locale?: string; at: number};

/**
 * Called when the visitor presses a provider button in the sign-in modal,
 * which states that continuing means agreeing to the terms. The acceptance
 * can only be stored once the account exists, so it is parked here across the
 * OAuth redirect and written by `flushPendingTermsAcceptance`.
 */
export function rememberTermsAcceptance(locale?: string): void {
  if (typeof window === 'undefined') return;
  try {
    const pending: Pending = {version: LEGAL_TERMS_VERSION, locale, at: Date.now()};
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pending));
  } catch {
    /* storage unavailable: sign-in still works, the record is skipped */
  }
}

function readPending(): Pending | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Pending>;
    if (typeof parsed.version !== 'string' || typeof parsed.at !== 'number') return null;
    if (Date.now() - parsed.at > MAX_AGE_MS) return null;
    return {version: parsed.version, locale: typeof parsed.locale === 'string' ? parsed.locale : undefined, at: parsed.at};
  } catch {
    return null;
  }
}

/**
 * Writes the parked acceptance for the signed-in user. Never throws: a failed
 * record must not break sign-in. The marker is cleared on success and when it
 * is stale or unreadable; after a failure it is kept so the next sign-in
 * retries.
 */
export async function flushPendingTermsAcceptance(): Promise<void> {
  if (typeof window === 'undefined') return;
  const pending = readPending();
  const clear = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };
  if (!pending) {
    clear();
    return;
  }
  try {
    const {error} = await supabase.rpc('accept_terms', {
      p_version: pending.version,
      p_locale: pending.locale ?? null,
    });
    if (error) throw error;
    clear();
  } catch (err) {
    logger.error('[Legal] Unable to record terms acceptance', err instanceof Error ? err.message : String(err));
  }
}
