/**
 * The company that operates cadautoscript.com and sells its subscriptions.
 *
 * Shown on every page under /legal/ through <OperatorDetails />. Fill in the
 * empty fields before paid plans are offered: Estonian and EU law require a
 * seller to publish its registry code, address and an e-mail address. Fields
 * left empty are simply not rendered.
 */
export const LEGAL_ENTITY = {
  name: 'Osmyka OÜ',
  legalForm: 'private limited company (osaühing)',
  country: 'Estonia',
  /** Estonian Business Register code (registrikood), 8 digits. */
  registryCode: '',
  /** Registered address. */
  address: '',
  /** VAT number (KMKR), if registered for VAT. */
  vatNumber: '',
  /** General contact and consumer enquiries. */
  email: '',
  /** Privacy requests. Falls back to `email` when empty. */
  privacyEmail: '',
} as const;

/** Bumped whenever the legal texts change in substance. */
export const LEGAL_LAST_UPDATED = '31 December 2026';
