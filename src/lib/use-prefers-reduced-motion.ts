'use client'

import { useSyncExternalStore } from 'react'

const preference = typeof window === 'undefined'
  ? undefined
  : window.matchMedia?.('(prefers-reduced-motion: reduce)')

function subscribe(notify: () => void) {
  preference?.addEventListener('change', notify)
  return () => preference?.removeEventListener('change', notify)
}

// Use the same initial markup on the server and during hydration.
export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribe, () => preference?.matches ?? false, () => false)
}
