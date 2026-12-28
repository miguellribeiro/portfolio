import { useSyncExternalStore } from 'react';

/** Acompanha uma media query (engine/breakpoints.js). */
export function useMedia(query) {
  return useSyncExternalStore((cb) => {
    const media = window.matchMedia(query);
    media.addEventListener('change', cb);
    return () => media.removeEventListener('change', cb);
  }, () => window.matchMedia(query).matches);
}
