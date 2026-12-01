import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

/** Subscribe to a CSS media query with SSR-safe defaults. */
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mql = window.matchMedia(query)
    const onChange = (event) => setMatches(event.matches)
    setMatches(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])

  return matches
}

/**
 * Decides whether this device should render the WebGL scenes.
 *
 * Heavy 3D is reserved for pointer-capable, reasonably wide, reasonably
 * powerful devices. Everything else gets the layered 2D fallback, which is
 * a first-class visual rather than a degraded one.
 */
export function useCanRender3D() {
  const prefersReducedMotion = useReducedMotion()
  const isNarrow = useMediaQuery('(max-width: 767px)')
  const isCoarse = useMediaQuery('(pointer: coarse)')
  const [capable, setCapable] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const cores = navigator.hardwareConcurrency ?? 4
    const memory = typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : 4
    const lowPower = cores <= 2 || memory < 4

    let webgl = false
    try {
      const canvas = document.createElement('canvas')
      webgl = Boolean(
        canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl')
      )
    } catch {
      webgl = false
    }

    setCapable(webgl && !lowPower)
  }, [])

  return {
    enabled: capable && !prefersReducedMotion && !isNarrow && !isCoarse,
    prefersReducedMotion: Boolean(prefersReducedMotion),
    isNarrow,
  }
}

/** Lock document scroll while a modal or drawer is open, without layout shift. */
export function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked || typeof document === 'undefined') return
    const { body } = document
    const previousOverflow = body.style.overflow
    const previousPadding = body.style.paddingRight
    const gutter = window.innerWidth - document.documentElement.clientWidth

    body.style.overflow = 'hidden'
    if (gutter > 0) body.style.paddingRight = `${gutter}px`

    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPadding
    }
  }, [locked])
}

/** Track which section is currently in view, for navigation highlighting. */
export function useScrollSpy(ids, offset = 120) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    if (typeof window === 'undefined') return

    const onScroll = () => {
      let current = ids[0] ?? ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.getBoundingClientRect().top - offset <= 0) current = id
      }
      setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ids, offset])

  return active
}
