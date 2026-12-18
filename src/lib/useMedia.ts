import { useSyncExternalStore } from 'react'

export function useMedia(query: string, serverFallback = false) {
  return useSyncExternalStore(
    (notify) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', notify)
      return () => mql.removeEventListener('change', notify)
    },
    () => window.matchMedia(query).matches,
    () => serverFallback,
  )
}

/** Cena completa de scroll somente com espaço, altura e movimento permitidos. */
export const useCinematic = () =>
  useMedia('(prefers-reduced-motion: no-preference) and (min-height: 560px)')
