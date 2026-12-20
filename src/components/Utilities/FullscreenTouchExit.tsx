import React from 'react';
import Head from '@docusaurus/Head';
import {Minimize} from 'lucide-react';

type Props = {
  isFullscreen: boolean;
  label: string;
  onExit: () => void;
};

/**
 * Exit button for full-screen mode on touch devices, where the hover zones do
 * not work. CSS (util-shell.css) shows it only on touch screens and keeps free
 * space for it, so it never covers the tool inside the frame.
 */
export default function FullscreenTouchExit({isFullscreen, label, onExit}: Props) {
  return (
    <>
      {/* env(safe-area-inset-*) is zero without viewport-fit=cover. Set it only
          during full screen, so other pages keep their layout. */}
      {isFullscreen ? (
        <Head>
          <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
        </Head>
      ) : null}
      <button type="button" className="utility-fullscreen-touch-exit" aria-label={label} onClick={onExit}>
        <Minimize size={22} aria-hidden="true" />
      </button>
    </>
  );
}
