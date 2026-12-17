import { useSyncExternalStore } from 'react'

function mediaQuery(query: string) {
  const media = typeof window === 'undefined' ? null : window.matchMedia(query)
  const subscribe = (notify: () => void) => {
    media?.addEventListener('change', notify)
    return () => media?.removeEventListener('change', notify)
  }
  const snapshot = () => media?.matches ?? false
  return function useMediaQuery() {
    return useSyncExternalStore(subscribe, snapshot, () => false)
  }
}

export const useCompactNav = mediaQuery('(width < 60rem)')
export const useReduced = mediaQuery('(prefers-reduced-motion: reduce)')
export const useEntrances = mediaQuery(
  '(min-width: 48rem) and (hover: hover) and (prefers-reduced-motion: no-preference)'
)

export const ease = [0.22, 1, 0.36, 1] as const
export const entrance = { duration: .4, ease }
export const stagger = .06
const visible = { opacity: 1, y: 0 }

export function useReveal() {
  const enabled = useEntrances()
  return (index = 0) => enabled ? {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 0, y: 10 },
    whileInView: visible,
    viewport: { once: true, amount: .05 },
    transition: { ...entrance, delay: (index % 3) * stagger }
  } : {
    initial: false as const,
    animate: visible,
    transition: { duration: 0 }
  }
}

