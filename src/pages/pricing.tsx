import React, {useCallback, useEffect, useMemo, useState} from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {useAuthModal} from '@site/src/contexts/AuthModalContext';
import {useAuthStatus} from '@site/src/hooks/useAuthStatus';
import {useI18n} from '@site/src/contexts/I18nContext';
import {getMyRole, listMyWorkspaces, type Workspace} from '@site/src/shared/workspaces';
import {
  BillingError,
  formatPrice,
  hasBillingAccount,
  listMySubscriptions,
  listPlanLimits,
  listPrices,
  openBillingPortal,
  startCheckout,
  type BillingInterval,
  type MySubscription,
  type PaidPlan,
  type PlanLimit,
  type PlanPrice,
} from '@site/src/shared/billing';
import styles from './pricing.module.css';

const PLAN_ORDER: PaidPlan[] = ['pro', 'team'];
const KNOWN_ERRORS = new Set([
  'not_authenticated',
  'plan_unavailable',
  'already_subscribed',
  'checkout_in_progress',
  'not_workspace_owner',
  'workspace_required',
  'no_billing_account',
  'payment_provider_error',
]);

export default function PricingPage(): React.JSX.Element {
  const {t, locale} = useI18n();
  const {openLoginModal} = useAuthModal();
  const {user, isAuthenticated, authChecked} = useAuthStatus();
  const {search} = useLocation();

  const [prices, setPrices] = useState<PlanPrice[] | null>(null);
  const [limits, setLimits] = useState<PlanLimit[]>([]);
  const [loadedSubscriptions, setSubscriptions] = useState<MySubscription[]>([]);
  const [loadedWorkspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loadedBillingAccount, setBillingAccount] = useState(false);
  const [interval, setBillingInterval] = useState<BillingInterval>('month');
  const [workspaceId, setWorkspaceId] = useState('');
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const checkoutResult = useMemo(() => new URLSearchParams(search).get('checkout'), [search]);

  useEffect(() => {
    let cancelled = false;
    void Promise.all([listPrices(), listPlanLimits()]).then(([nextPrices, nextLimits]) => {
      if (cancelled) return;
      setPrices(nextPrices);
      setLimits(nextLimits);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return undefined;
    let cancelled = false;
    void Promise.all([
      listMySubscriptions(),
      listMyWorkspaces().catch(() => [] as Workspace[]),
      hasBillingAccount(),
    ]).then(([nextSubscriptions, nextWorkspaces, nextBillingAccount]) => {
      if (cancelled) return;
      setSubscriptions(nextSubscriptions);
      setWorkspaces(nextWorkspaces);
      setBillingAccount(nextBillingAccount);
    });
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, checkoutResult]);

  // Data loaded for a previous session must not outlive it.
  const subscriptions = isAuthenticated ? loadedSubscriptions : [];
  // The list can hold subscriptions that are not the viewer's own: a member
  // reads their workspace's, and an administrator reads everybody's.
  const personalPlan =
    (user?.id ? subscriptions.find((subscription) => subscription.userId === user.id)?.planId : null) ?? null;
  // The portal is where an unpaid, paused or incomplete subscription is fixed
  // or cancelled, so it is offered to every billing customer, not only to
  // those whose subscription currently grants access. It belongs to whoever
  // pays, so somebody else's subscription does not open it.
  const canManage = isAuthenticated && (loadedBillingAccount || personalPlan !== null);

  const ownedWorkspaces = useMemo(
    () => (isAuthenticated ? loadedWorkspaces : []).filter((workspace) => getMyRole(workspace, user?.id) === 'owner'),
    [isAuthenticated, loadedWorkspaces, user?.id],
  );
  const selectedWorkspaceId = workspaceId || ownedWorkspaces[0]?.id || '';

  const plansOnSale = PLAN_ORDER.filter((plan) => prices?.some((price) => price.plan === plan));
  const hasYearly = prices?.some((price) => price.interval === 'year') ?? false;
  const hasMonthly = prices?.some((price) => price.interval === 'month') ?? false;
  const activeInterval: BillingInterval = interval === 'year' && !hasYearly ? 'month' : interval === 'month' && !hasMonthly ? 'year' : interval;

  const showError = useCallback(
    (err: unknown) => {
      const code = err instanceof BillingError && KNOWN_ERRORS.has(err.code) ? err.code : 'unexpected_error';
      setError(t(`pricing.errors.${code}`));
    },
    [t],
  );

  const subscribe = async (plan: PaidPlan) => {
    setError(null);
    if (!isAuthenticated) {
      openLoginModal();
      return;
    }
    if (!consent) {
      setError(t('pricing.errors.consent_required'));
      return;
    }
    setBusy(plan);
    try {
      const url = await startCheckout({
        plan,
        interval: activeInterval,
        workspaceId: plan === 'team' ? selectedWorkspaceId : undefined,
        locale,
        immediateStart: true,
      });
      window.location.assign(url);
    } catch (err) {
      showError(err);
      setBusy(null);
    }
  };

  const manage = async () => {
    setError(null);
    setBusy('portal');
    try {
      window.location.assign(await openBillingPortal(locale));
    } catch (err) {
      showError(err);
      setBusy(null);
    }
  };

  const limitLines = (planId: string) =>
    limits
      .filter((limit) => limit.planId === planId)
      .map((limit) => ({key: limit.limitKey, text: t(`pricing.limits.${limit.limitKey}`, {value: String(limit.value)})}))
      // An unknown limit key resolves to itself; leave it out instead of showing it.
      .filter((line) => !line.text.startsWith('pricing.limits.'));

  const isCurrent = (plan: PaidPlan) =>
    plan === 'team'
      ? subscriptions.some((subscription) => subscription.workspaceId === selectedWorkspaceId && subscription.planId === 'team')
      : personalPlan === plan;

  return (
    <Layout title={t('pricing.title')} description={t('pricing.intro')}>
      {/* Until a plan is on sale the page has nothing to offer a search engine. */}
      {plansOnSale.length === 0 ? (
        <Head>
          <meta name="robots" content="noindex" />
        </Head>
      ) : null}
      <main className={styles.main}>
        <h1>{t('pricing.title')}</h1>
        <p className={styles.intro}>{t('pricing.intro')}</p>

        {checkoutResult === 'success' ? (
          <p className={`${styles.notice} ${styles.noticeSuccess}`} role="status">
            {t('pricing.checkoutSuccess')}
          </p>
        ) : null}
        {checkoutResult === 'cancelled' ? (
          <p className={styles.notice} role="status">
            {t('pricing.checkoutCancelled')}
          </p>
        ) : null}
        {error ? (
          <p className={`${styles.notice} ${styles.noticeError}`} role="alert">
            {error}
          </p>
        ) : null}

        {prices !== null && plansOnSale.length === 0 ? <p className={styles.notice}>{t('pricing.notOnSale')}</p> : null}

        {plansOnSale.length > 0 && hasYearly && hasMonthly ? (
          <div className={styles.toggle} role="group" aria-label={t('pricing.billingPeriod')}>
            <button type="button" aria-pressed={activeInterval === 'month'} onClick={() => setBillingInterval('month')}>
              {t('pricing.monthly')}
            </button>
            <button type="button" aria-pressed={activeInterval === 'year'} onClick={() => setBillingInterval('year')}>
              {t('pricing.yearly')}
            </button>
          </div>
        ) : null}

        <div className={styles.grid}>
          <section className={`${styles.card} ${authChecked && isAuthenticated && !personalPlan ? styles.cardCurrent : ''}`}>
            <h2 className={styles.planName}>{t('pricing.plans.free.name')}</h2>
            <p className={styles.planFor}>{t('pricing.plans.free.for')}</p>
            <p className={styles.price}>{t('pricing.freePrice')}</p>
            <ul className={styles.limits}>
              {limitLines('free').map((line) => (
                <li key={line.key}>{line.text}</li>
              ))}
            </ul>
          </section>

          {plansOnSale.map((plan) => {
            const price = prices?.find((item) => item.plan === plan && item.interval === activeInterval);
            const current = isCurrent(plan);
            const needsWorkspace = plan === 'team' && isAuthenticated && ownedWorkspaces.length === 0;
            return (
              <section key={plan} className={`${styles.card} ${current ? styles.cardCurrent : ''}`}>
                <h2 className={styles.planName}>{t(`pricing.plans.${plan}.name`)}</h2>
                <p className={styles.planFor}>{t(`pricing.plans.${plan}.for`)}</p>
                <p className={styles.price}>
                  {price ? formatPrice(price.amount, price.currency, locale) : '—'}{' '}
                  <span className={styles.pricePer}>
                    {t(activeInterval === 'year' ? 'pricing.perYear' : 'pricing.perMonth')}
                  </span>
                </p>
                <ul className={styles.limits}>
                  {limitLines(plan).map((line) => (
                    <li key={line.key}>{line.text}</li>
                  ))}
                </ul>

                {plan === 'team' && ownedWorkspaces.length > 0 ? (
                  <label className={styles.field}>
                    {t('pricing.workspace')}
                    <select value={selectedWorkspaceId} onChange={(event) => setWorkspaceId(event.target.value)}>
                      {ownedWorkspaces.map((workspace) => (
                        <option key={workspace.id} value={workspace.id}>
                          {workspace.name}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : null}

                {current ? (
                  <button type="button" className="button button--secondary" disabled>
                    {t('pricing.currentPlan')}
                  </button>
                ) : needsWorkspace ? (
                  <Link className="button button--secondary" to="/workspaces/">
                    {t('pricing.createWorkspace')}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="button button--primary"
                    disabled={!price || busy !== null}
                    aria-busy={busy === plan}
                    onClick={() => void subscribe(plan)}
                  >
                    {busy === plan ? t('pricing.redirecting') : t('pricing.subscribe')}
                  </button>
                )}
              </section>
            );
          })}
        </div>

        {plansOnSale.length > 0 ? (
          <>
            <label className={styles.consent}>
              <input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} />
              <span>
                {t('pricing.consentBefore')}
                <Link to="/legal/subscription-terms/">{t('pricing.consentTerms')}</Link>
                {t('pricing.consentAfter')}
              </span>
            </label>
            <p className={styles.small}>{t('pricing.taxNote')}</p>
          </>
        ) : null}

        {canManage ? (
          <div className={styles.manage}>
            <button
              type="button"
              className="button button--secondary"
              disabled={busy !== null}
              aria-busy={busy === 'portal'}
              onClick={() => void manage()}
            >
              {busy === 'portal' ? t('pricing.redirecting') : t('pricing.manage')}
            </button>
            <p className={styles.small}>{t('pricing.manageHint')}</p>
          </div>
        ) : null}
      </main>
    </Layout>
  );
}
