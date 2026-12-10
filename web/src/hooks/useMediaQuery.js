import { useCallback, useSyncExternalStore } from 'react';

// Lê uma media query sem re-render contínuo: só notifica quando o resultado muda.
export default function useMediaQuery(query, serverFallback = false) {
  const subscribe = useCallback(
    notify => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', notify);
      return () => mql.removeEventListener('change', notify);
    },
    [query]
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => serverFallback
  );
}
