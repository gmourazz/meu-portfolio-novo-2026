import { useMediaQuery } from './useMediaQuery';

/** `true` quando a pessoa pediu menos movimento no sistema. */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
