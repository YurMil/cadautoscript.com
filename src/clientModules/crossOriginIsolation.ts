import type {ClientModule} from '@docusaurus/types';

// The WebSTEP viewer page is sent with COOP/COEP headers (see vercel.json),
// so its framed app can be crossOriginIsolated. Headers belong to a document,
// and Docusaurus changes routes without loading a new one. Crossing into or
// out of the isolated pages therefore loads the target page in full:
// otherwise the old document's policy stays (blocking other tools' iframes)
// or the new one's never applies.
const ISOLATED = /^\/(?:(?:ru|ua|de|es|et)\/)?utilities\/webstep-viewer(?:\/|$)/;

export function isolatedPath(pathname: string): boolean {
  return ISOLATED.test(pathname);
}

const crossOriginIsolation: ClientModule = {
  onRouteUpdate({location, previousLocation}) {
    if (!previousLocation) {
      return;
    }
    if (isolatedPath(location.pathname) !== isolatedPath(previousLocation.pathname)) {
      window.location.assign(location.pathname + location.search + location.hash);
    }
  },
};

export default crossOriginIsolation;
