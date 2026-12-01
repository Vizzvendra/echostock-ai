import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { NAV_LINKS } from '../../data/site.js'
import { useCommerce } from '../../context/EnquiryContext.jsx'
import { useBodyScrollLock, useScrollSpy } from '../../hooks/useEnvironment.js'
import { Button, cx } from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'

const SPY_IDS = NAV_LINKS.map((link) => link.href.slice(1))

/** Compact wordmark: the glasses silhouette plus the brand name. */
function Wordmark({ tone = 'light' }) {
  const stroke = tone === 'light' ? '#354B40' : '#FAF9F6'
  return (
    <span className="flex items-center gap-2 sm:gap-2.5">
      <svg
        viewBox="0 0 44 22"
        className="h-[1.1rem] w-[2.2rem] sm:h-[1.3rem] sm:w-[2.6rem]"
        aria-hidden="true"
      >
        <rect x="2.2" y="6" width="16" height="11" rx="5.5" fill="none" stroke={stroke} strokeWidth="2.1" />
        <rect x="25.8" y="6" width="16" height="11" rx="5.5" fill="none" stroke={stroke} strokeWidth="2.1" />
        <path d="M18.2 10.4q3.8-2.4 7.6 0" fill="none" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
        <path d="M2.2 9.4Q0.4 6.6 1.6 4.4" fill="none" stroke="#A8B5A0" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M41.8 9.4Q43.6 6.6 42.4 4.4" fill="none" stroke="#A8B5A0" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="22" cy="18.6" r="1.5" fill="#A8B5A0" />
      </svg>
      <span
        className={cx(
          'font-display font-extrabold',
          'text-[0.8125rem] tracking-[0.09em] sm:text-[0.9375rem] sm:tracking-[0.13em]',
          tone === 'light' ? 'text-charcoal' : 'text-ivory'
        )}
      >
        ECHOSTOCK<span className="text-sage-deep"> AI</span>
      </span>
    </span>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useScrollSpy(SPY_IDS)
  const { open: openEnquiry, openCheckout } = useCommerce()
  const reduce = useReducedMotion()

  useBodyScrollLock(menuOpen)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the drawer as soon as the layout is wide enough not to need it.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 1024px)')
    const onChange = (event) => event.matches && setMenuOpen(false)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  const go = (href) => (event) => {
    event.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (!target) return
    // Let the drawer finish closing before scrolling, so the motion reads well.
    window.setTimeout(
      () => target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }),
      menuOpen ? 220 : 0
    )
  }

  return (
    <>
      <a
        href="#products"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-sm focus:text-ivory"
      >
        Skip to content
      </a>

      <header
        className={cx(
          'fixed inset-x-0 top-0 z-[70] transition-[background-color,box-shadow,border-color] duration-500',
          scrolled || menuOpen
            ? 'border-b border-stone/70 bg-ivory/85 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        )}
        style={{ WebkitBackdropFilter: scrolled || menuOpen ? 'blur(16px)' : 'none' }}
      >
        <div className="shell container-px">
          <div className="flex h-[var(--nav-h)] items-center justify-between gap-4">
            <a
              href="#home"
              onClick={go('#home')}
              className="shrink-0 rounded-lg"
              aria-label="EchoStock AI, back to top"
            >
              <Wordmark />
            </a>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {NAV_LINKS.map((link) => {
                  const isActive = active === link.href.slice(1)
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={go(link.href)}
                        aria-current={isActive ? 'true' : undefined}
                        className={cx(
                          'relative block rounded-full px-3.5 py-2 text-[0.8125rem] font-medium transition-colors duration-200',
                          isActive ? 'text-forest' : 'text-ash hover:text-charcoal'
                        )}
                      >
                        {link.label}
                        {isActive && (
                          <motion.span
                            layoutId="nav-active"
                            className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-sage-deep"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          />
                        )}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                /* `max-sm:hidden` rather than `hidden sm:inline-flex`: the
                   Button's base class already sets `inline-flex`, and an
                   unprefixed `hidden` does not reliably win that cascade. */
                className="max-sm:hidden"
                onClick={() => openEnquiry('demo')}
              >
                Request Demo
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon="arrow-right"
                onClick={() => openCheckout(1)}
                /* The arrow is dropped on the narrowest phones so the brand,
                   the CTA and the menu trigger all fit on one 320px row. */
                className="max-sm:gap-0 max-sm:px-3.5 max-sm:[&>svg]:hidden"
              >
                Buy Now
              </Button>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                className="relative ml-0.5 grid h-9 w-9 place-items-center rounded-full border border-stone bg-white/70 text-charcoal transition-colors hover:bg-white sm:ml-1 sm:h-10 sm:w-10 lg:hidden"
              >
                <span className="relative block h-3.5 w-[1.125rem]">
                  <motion.span
                    className="absolute left-0 h-[1.8px] w-full rounded-full bg-charcoal"
                    animate={menuOpen ? { top: 6, rotate: 45 } : { top: 1, rotate: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <motion.span
                    className="absolute left-0 top-[6px] h-[1.8px] w-full rounded-full bg-charcoal"
                    animate={menuOpen ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                  <motion.span
                    className="absolute left-0 h-[1.8px] w-full rounded-full bg-charcoal"
                    animate={menuOpen ? { top: 6, rotate: -45 } : { top: 11, rotate: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav"
              key="drawer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-stone/70 bg-ivory/95 backdrop-blur-xl lg:hidden"
            >
              <nav aria-label="Mobile" className="shell container-px py-5">
                <ul className="flex flex-col">
                  {NAV_LINKS.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={reduce ? false : { opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + i * 0.045, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="border-b border-stone/60 last:border-b-0"
                    >
                      <a
                        href={link.href}
                        onClick={go(link.href)}
                        className="flex items-center justify-between py-3.5 text-[1.0625rem] font-medium text-charcoal"
                      >
                        {link.label}
                        <Icon name="arrow-up-right" className="h-4 w-4 text-ash" />
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-col gap-2.5 pb-1">
                  <Button
                    variant="primary"
                    size="lg"
                    icon="arrow-right"
                    className="w-full"
                    onClick={() => {
                      setMenuOpen(false)
                      openCheckout(1)
                    }}
                  >
                    Buy Now
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      setMenuOpen(false)
                      openEnquiry('demo')
                    }}
                  >
                    Request a Demo
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
