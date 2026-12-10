import type {ClientModule} from '@docusaurus/types';

// Some utility pages are sent with document-level headers (see vercel.json):
// - the WebSTEP viewer page gets COOP/COEP, so its framed app can be
//   crossOriginIsolated;
// - QR Master and Whisper Transcriber get a Permissions-Policy that allows the
//   camera or the microphone for their same-origin iframe.
// Headers belong to a document, and Docusaurus changes routes without loading
// a new one. Moving between pages with different headers therefore loads the
// target page in full: otherwise the old document's policy stays (blocking
// other tools' iframes, or the camera and microphone) or the new one's never
// applies.
const GROUPS: ReadonlyArray<readonly [string, RegExp]> = [
  ['webstep-viewer', /^\/(?:(?:ru|ua|de|es|et)\/)?utilities\/webstep-viewer(?:\/|$)/],
  ['qr-master', /^\/(?:(?:ru|ua|de|es|et)\/)?utilities\/qr-master(?:\/|$)/],
  ['whisper-transcriber', /^\/(?:(?:ru|ua|de|es|et)\/)?utilities\/whisper-transcriber(?:\/|$)/],
];

/** Which header set the page at `pathname` is served with ('' for the site default). */
export function headerGroup(pathname: string): string {
  for (const [name, pattern] of GROUPS) {
    if (pattern.test(pathname)) {
      return name;
    }
  }
  return '';
}

export function isolatedPath(pathname: string): boolean {
  return headerGroup(pathname) === 'webstep-viewer';
}

const documentHeaders: ClientModule = {
  onRouteUpdate({location, previousLocation}) {
    if (!previousLocation) {
      return;
    }
    if (headerGroup(location.pathname) !== headerGroup(previousLocation.pathname)) {
      window.location.assign(location.pathname + location.search + location.hash);
    }
  },
};

export default documentHeaders;
