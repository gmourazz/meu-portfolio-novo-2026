import { useSyncExternalStore } from 'react';

// Hora em que a página abriu (estável durante a visita) e hora do build (a mesma usada no HTML pré-renderizado).
const OPENED_AT = Date.now();
const noop = () => () => {};

/**
 * "Agora" para regras de data (ex.: fim da promoção). Na hidratação usa a hora do build, igual ao HTML
 * gerado; em seguida troca para a hora real, então datas que mudaram desde o build se corrigem sozinhas.
 */
export function useNow(): number {
  return useSyncExternalStore(noop, () => OPENED_AT, () => __BUILD_TIME__);
}
