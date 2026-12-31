/**
 * The company that operates cadautoscript.com and sells its subscriptions.
 *
 * Shown on every page under /legal/ through <OperatorDetails />. The details
 * match the ones the company publishes on https://osmyka.com. Fields left
 * empty are not rendered: the company is not VAT-registered, so `vatNumber`
 * stays empty until that changes.
 */
export const LEGAL_ENTITY = {
  name: 'Osmyka OÜ',
  legalForm: 'private limited company (osaühing)',
  country: 'Estonia',
  /** Estonian Business Register code (registrikood), 8 digits. */
  registryCode: '17585915',
  /** Registered address. */
  address: 'Heina tn 33, Põhja-Tallinna linnaosa, 10412 Tallinn, Harju maakond, Estonia',
  /** VAT number (KMKR), if registered for VAT. */
  vatNumber: '',
  /** General contact and consumer enquiries. */
  email: 'info@osmyka.com',
  /** Privacy requests. Falls back to `email` when empty. */
  privacyEmail: '',
} as const;

/** ISO date. Bumped whenever the legal texts change in substance. */
const LEGAL_LAST_UPDATED_ISO = '2026-12-31';

/**
 * The "Last updated" date written out for a BCP 47 language tag. The translated
 * pages under i18n/ pass their own tag (`uk` for the `ua` locale).
 */
export const formatLegalDate = (languageTag: string): string =>
  new Intl.DateTimeFormat(languageTag, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(LEGAL_LAST_UPDATED_ISO));

/** The date as the English (authoritative) pages show it. */
export const LEGAL_LAST_UPDATED = formatLegalDate('en-GB');
