import { useCallback, useSyncExternalStore } from 'react';

/**
 * `true` enquanto a media query casar; reage a mudanças (resize, rotação).
 * No HTML pré-renderizado vale `serverValue`; o navegador corrige logo depois da hidratação, sem erro.
 */
export function useMediaQuery(query: string, serverValue = false): boolean {
  const subscribe = useCallback((onChange: () => void) => {
    const mq = window.matchMedia(query);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => serverValue);
}
