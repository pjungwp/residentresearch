import { useEffect, useRef } from 'react';

let openWindows = 0;

/** While `open`, the browser's Back closes this window instead of leaving the page. */
export function useBackCloses(open: boolean, close: () => void) {
  const latest = useRef(close);
  useEffect(() => {
    latest.current = close;
  });
  useEffect(() => {
    if (!open) return;
    openWindows++;
    window.AppBack?.overlay(() => latest.current());
    return () => {
      openWindows--;
      // Wait a moment: another window may be taking this one's place, or a link in it may be opening a page.
      setTimeout(() => openWindows === 0 && window.AppBack?.done());
    };
  }, [open]);
}
