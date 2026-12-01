import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { BRAND } from '../../data/site.js'
import { useCommerce } from '../../context/EnquiryContext.jsx'
import { useCanRender3D } from '../../hooks/useEnvironment.js'
import { Button, Section } from '../ui/Primitives.jsx'
import Price from '../ui/Price.jsx'
import Icon from '../ui/Icon.jsx'
import ProductCarousel from './ProductCarousel.jsx'

const EASE = [0.22, 1, 0.36, 1]

const PROOF = [
  { icon: 'mic', label: 'Hands-free voice' },
  { icon: 'pin', label: 'Exact rack locations' },
  { icon: 'camera', label: 'Camera snapshots' },
]

/**
 * The first screen.
 *
 * Ordered the way a product display page is read on a phone: image slides,
 * heading, one-line description, then the buy button. On desktop the slides
 * move alongside the copy instead of above it.
 */
export default function Hero() {
  const { openCheckout, open: openEnquiry } = useCommerce()
  const { enabled: can3D, prefersReducedMotion } = useCanRender3D()
  const reduce = useReducedMotion()

  // Render-free channels into the WebGL scene: writing pointer and scroll to
  // refs keeps both out of React's render path entirely.
  const pointer = useRef({ x: 0, y: 0, active: true })
  const scroll = useRef(0)
  const stage = useRef(null)

  useEffect(() => {
    if (!can3D) return

    const onPointerMove = (event) => {
      const el = stage.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      pointer.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.current.y = ((event.clientY - rect.top) / rect.height) * 2 - 1
    }

    const onScroll = () => {
      const el = stage.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      scroll.current = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)))
    }

    onScroll()
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
    }
  }, [can3D])

  const fadeUp = (delay) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        }

  return (
    <Section id="home" tone="ivory" className="overflow-hidden pt-[var(--nav-h)]">
      {/* ambient background: soft sage wash, no neon and no glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-[12%] -top-[18%] h-[38rem] w-[38rem] rounded-full bg-sage/18 blur-[120px]" />
        <div className="absolute -right-[10%] top-[26%] h-[32rem] w-[32rem] rounded-full bg-sand/70 blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(216,210,199,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(216,210,199,0.5) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 20%, transparent 75%)',
          }}
        />
      </div>

      <div className="shell container-px relative pb-16 pt-4 sm:pb-20 sm:pt-12 lg:pb-28 lg:pt-16">
        <div className="grid items-center gap-7 sm:gap-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-14 lg:gap-y-10 xl:gap-20">
          {/* ------------------------------------------- slides (first on mobile) */}
          <motion.div
            ref={stage}
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.05, ease: EASE }}
            className="relative order-1 w-full lg:order-2"
          >
            <ProductCarousel pointer={pointer} scroll={scroll} can3D={can3D} />
          </motion.div>

          {/* ---------------------------------------------------- copy + buy */}
          <div className="order-2 flex flex-col items-start lg:order-1">
            <motion.span
              {...fadeUp(0.05)}
              className="inline-flex items-center gap-2.5 rounded-full border border-sage-deep/30 bg-sage/20 px-3.5 py-2"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-forest" />
                {!reduce && (
                  <motion.span
                    className="absolute inline-flex h-full w-full rounded-full bg-forest"
                    animate={{ scale: [1, 2.6, 1], opacity: [0.7, 0, 0.7] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}
              </span>
              <span className="type-eyebrow text-forest">AI-Powered Warehouse Assistant</span>
            </motion.span>

            <motion.h1 {...fadeUp(0.1)} className="type-hero mt-5 font-extrabold text-charcoal">
              Your warehouse.
              <br />
              Your voice.
              <br />
              <span className="relative inline-block">
                <span className="relative z-10">Your control.</span>
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[0.1em] -z-0 h-[0.3em] rounded-full bg-sage/55"
                  initial={reduce ? false : { scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.85, delay: 0.6, ease: EASE }}
                />
              </span>
            </motion.h1>

            <motion.p {...fadeUp(0.16)} className="type-lead mt-5 max-w-[46ch] text-ash">
              Meet {BRAND.shortName} — the hands-free inventory assistant powered by{' '}
              <span className="font-medium text-charcoal">{BRAND.hardware}</span>.
            </motion.p>

            {/* price sits with the buy button, as it would on any listing */}
            <motion.div {...fadeUp(0.22)} className="mt-6">
              <Price size="md" />
            </motion.div>

            <motion.div
              {...fadeUp(0.28)}
              className="mt-5 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <Button
                variant="primary"
                size="lg"
                icon="arrow-right"
                onClick={() => openCheckout(1)}
                className="w-full sm:w-auto"
              >
                Buy Now
              </Button>
              <Button
                as="a"
                href="#features"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Features
              </Button>
            </motion.div>

            <motion.button
              {...fadeUp(0.32)}
              type="button"
              onClick={() => openEnquiry('demo')}
              className="mt-3 text-[0.8125rem] font-medium text-forest underline underline-offset-4 transition-colors hover:text-charcoal"
            >
              Or request a demo first
            </motion.button>

            {/* the differentiator, stated once and early */}
            <motion.div
              {...fadeUp(0.38)}
              className="mt-8 w-full max-w-[30rem] overflow-hidden rounded-2xl border border-stone/80 bg-white/70 backdrop-blur-sm"
            >
              <div className="flex items-start gap-3 px-4 py-3.5">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sage/35 text-forest">
                  <Icon name="mic" className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
                <p className="text-[0.875rem] leading-relaxed text-ash">
                  <span className="font-medium text-charcoal">
                    “Hey Echo, where can I find Basmati Rice?”
                  </span>
                </p>
              </div>
              <div className="flex items-start gap-3 border-t border-stone/70 bg-forest px-4 py-3.5">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sage/30 text-sage">
                  <Icon name="pin" className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
                <p className="text-[0.875rem] leading-relaxed text-ivory/85">
                  “Your Basmati Rice is located at{' '}
                  <span className="font-semibold text-ivory">Row 3, Column B, Rack B4</span>.
                  Available stock: <span className="font-semibold text-ivory">250 units</span>.”
                </p>
              </div>
            </motion.div>

            <motion.ul
              {...fadeUp(0.44)}
              className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5"
            >
              {PROOF.map((item) => (
                <li key={item.label} className="flex items-center gap-2 text-[0.8125rem] text-ash">
                  <Icon name={item.icon} className="h-4 w-4 text-sage-deep" strokeWidth={1.8} />
                  {item.label}
                </li>
              ))}
            </motion.ul>

            {/* Kept below the buy controls: on a phone nothing should sit
                between the slides, the heading, the price and Buy Now. */}
            {!can3D && (
              <p className="mt-6 flex items-start gap-2 text-[0.75rem] leading-relaxed text-ash">
                <Icon name="eye" className="mt-px h-3.5 w-3.5 shrink-0 text-sage-deep" />
                {prefersReducedMotion
                  ? 'Showing the still product presentation because your system is set to reduce motion.'
                  : 'Showing the lightweight product presentation, used on mobile and lower-powered devices in place of the interactive 3D stage.'}
              </p>
            )}
          </div>
        </div>

        {/* scroll cue */}
        {!reduce && (
          <motion.div
            className="mt-12 hidden items-center gap-3 lg:flex"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            <span className="type-eyebrow text-ash">Scroll to explore</span>
            <span className="relative block h-9 w-[1px] overflow-hidden bg-stone">
              <motion.span
                className="absolute inset-x-0 top-0 h-3 bg-forest"
                animate={{ y: [-12, 36] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </motion.div>
        )}
      </div>
    </Section>
  )
}
