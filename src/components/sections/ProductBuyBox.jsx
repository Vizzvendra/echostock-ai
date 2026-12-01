import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { PRODUCT } from '../../data/site.js'
import { useCommerce } from '../../context/EnquiryContext.jsx'
import { useCanRender3D } from '../../hooks/useEnvironment.js'
import { Badge, Button, Reveal, Section, SectionHeader, cx } from '../ui/Primitives.jsx'
import Price from '../ui/Price.jsx'
import Icon from '../ui/Icon.jsx'
import Visual from '../scenes/Visual.jsx'
import GlassesCanvas from '../three/LazyGlassesCanvas.jsx'

const MAX_QTY = 25

/**
 * Turntable stage.
 *
 * The pointer scrubs the product along one axis, like the 360° spinners on a
 * retail listing. It is deliberately not the orbit viewer further down the
 * page: tighter telephoto crop, editorial side lighting, no plinth, no
 * shadow, no free rotation and no reset — move across, it turns; move away,
 * it drifts back on its own.
 *
 * Pointer position is written to a ref and to a CSS variable, so scrubbing
 * never triggers a React render.
 */
function SpinStage() {
  const { enabled: can3D, prefersReducedMotion } = useCanRender3D()
  const pointer = useRef({ x: 0, y: 0, active: false })
  const stage = useRef(null)

  const onMove = (event) => {
    const el = stage.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const ratio = (event.clientX - rect.left) / rect.width
    pointer.current.x = Math.max(-1, Math.min(1, ratio * 2 - 1))
    pointer.current.y = 0
    pointer.current.active = true
    el.style.setProperty('--scrub', `${Math.max(0, Math.min(1, ratio)) * 100}%`)
  }

  const onLeave = () => {
    pointer.current.active = false
    stage.current?.style.setProperty('--scrub', '50%')
  }

  return (
    <div
      ref={stage}
      onPointerMove={can3D ? onMove : undefined}
      onPointerLeave={can3D ? onLeave : undefined}
      style={{ '--scrub': '50%' }}
      className={cx(
        'group/stage relative isolate overflow-hidden rounded-[1.5rem] border border-stone/80 sm:rounded-[2rem]',
        'bg-[radial-gradient(120%_90%_at_18%_15%,#FFFFFF_0%,#F5F3EE_42%,#EAE5DA_100%)]',
        'aspect-[4/3] lg:aspect-auto lg:min-h-[34rem]'
      )}
    >
      {/* a single oversized ring, echoing a lens — distinct from the hero's
          soft plinth and the orbit viewer's plain sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18%] top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full border border-sage-deep/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-[22%] bottom-[-28%] h-[26rem] w-[26rem] rounded-full bg-sage/14"
      />

      {can3D ? (
        <>
          <GlassesCanvas mode="spin" pointer={pointer} className="absolute inset-0 h-full w-full" />

          {/* scrub track */}
          <div className="pointer-events-none absolute inset-x-6 bottom-6 sm:inset-x-8 sm:bottom-8">
            <div className="relative h-px w-full bg-charcoal/12">
              <span
                className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-forest transition-opacity duration-300"
                style={{ left: 'var(--scrub)' }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="type-eyebrow text-ash">Front</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-stone/70 bg-white/85 px-3 py-1.5 text-[0.6875rem] font-semibold text-charcoal backdrop-blur">
                <Icon name="arrow-left" className="h-3 w-3" strokeWidth={2.4} />
                Hover to spin
                <Icon name="arrow-right" className="h-3 w-3" strokeWidth={2.4} />
              </span>
              <span className="type-eyebrow text-ash">Profile</span>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Non-WebGL devices get a macro crop here, so this section still
              does not look like the full-product viewer further down. */}
          <div className="absolute inset-0 origin-[58%_46%] scale-[1.75]">
            <Visual slot="product-glasses" caption={false} />
          </div>
          <div className="pointer-events-none absolute inset-x-5 bottom-5 flex justify-center sm:inset-x-8 sm:bottom-7">
            <span className="rounded-full border border-stone/70 bg-white/85 px-3.5 py-1.5 text-[0.6875rem] font-medium text-ash backdrop-blur">
              {prefersReducedMotion
                ? 'Still product view, matching your reduced-motion setting'
                : 'Still product view on this device'}
            </span>
          </div>
        </>
      )}
    </div>
  )
}

export default function ProductBuyBox() {
  const { openCheckout, open: openEnquiry } = useCommerce()
  const [qty, setQty] = useState(1)
  const reduce = useReducedMotion()

  return (
    <Section id="products" tone="white" className="py-20 sm:py-24 lg:py-32">
      <div className="shell container-px">
        <SectionHeader
          eyebrow="The product"
          title="Explore EchoStock AI"
          lead="Smart glasses. Smarter warehouse operations."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10">
          <Reveal y={28}>
            <SpinStage />
          </Reveal>

          {/* ------------------------------------------------------ buy box */}
          <Reveal y={28} delay={0.08}>
            <div className="flex h-full flex-col rounded-[1.5rem] border border-stone/80 bg-offwhite p-6 shadow-card sm:rounded-[2rem] sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="forest">Hardware + AI solution</Badge>
                <span className="text-[0.75rem] text-ash">SKU {PRODUCT.sku}</span>
              </div>

              <h3 className="type-h3 mt-4 font-semibold text-charcoal">{PRODUCT.name}</h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ash">
                {PRODUCT.oneLiner}
              </p>

              <div className="mt-6 border-y border-stone/70 py-5">
                <Price size="lg" showNote />
              </div>

              {/* quantity + buy */}
              <div className="mt-6 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <span id="buybox-qty" className="text-[0.875rem] font-medium text-charcoal">
                    Quantity
                  </span>
                  <div
                    role="group"
                    aria-labelledby="buybox-qty"
                    className="inline-flex items-center rounded-full border border-stone bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      disabled={qty <= 1}
                      aria-label="Decrease quantity"
                      className="grid h-10 w-10 place-items-center rounded-full text-charcoal transition-colors hover:bg-offwhite disabled:opacity-35 disabled:hover:bg-transparent"
                    >
                      <span aria-hidden="true" className="block h-[1.5px] w-3.5 rounded-full bg-current" />
                    </button>
                    <span className="w-10 text-center font-display text-base font-bold tabular-nums text-charcoal">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
                      disabled={qty >= MAX_QTY}
                      aria-label="Increase quantity"
                      className="grid h-10 w-10 place-items-center rounded-full text-charcoal transition-colors hover:bg-offwhite disabled:opacity-35 disabled:hover:bg-transparent"
                    >
                      <span aria-hidden="true" className="relative block h-3.5 w-3.5">
                        <span className="absolute left-0 top-1/2 h-[1.5px] w-3.5 -translate-y-1/2 rounded-full bg-current" />
                        <span className="absolute left-1/2 top-0 h-3.5 w-[1.5px] -translate-x-1/2 rounded-full bg-current" />
                      </span>
                    </button>
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  icon="arrow-right"
                  onClick={() => openCheckout(qty)}
                  className="w-full"
                >
                  Buy Now
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => openEnquiry('demo')}
                  className="w-full"
                >
                  Request a Demo
                </Button>
              </div>

              {/* what's included */}
              <div className="mt-7 border-t border-stone/70 pt-6">
                <span className="type-eyebrow text-forest">What's included</span>
                <ul className="mt-4 flex flex-col gap-3.5">
                  {PRODUCT.included.map((item) => (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sage/25 text-forest">
                        <Icon name={item.icon} className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <span>
                        <span className="block text-[0.875rem] font-semibold text-charcoal">
                          {item.label}
                        </span>
                        <span className="block text-[0.8125rem] leading-snug text-ash">
                          {item.detail}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-6 flex items-start gap-2 text-[0.75rem] leading-relaxed text-ash">
                <Icon name="shield" className="mt-px h-4 w-4 shrink-0 text-sage-deep" />
                Prototype checkout built for a hiring assignment. No payment is taken and no card
                details are collected.
              </p>
            </div>
          </Reveal>
        </div>

        {/* three things to take away, kept visual rather than a spec list */}
        <Reveal delay={0.1}>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3 lg:mt-8">
            {PRODUCT.highlights.map((item, i) => (
              <li key={item.label}>
                <motion.div
                  whileHover={reduce ? undefined : { y: -3 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="flex h-full items-start gap-3.5 rounded-2xl border border-stone/80 bg-white p-5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest text-sage">
                    <Icon name={item.icon} className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.85} />
                  </span>
                  <span>
                    <span className="block font-display text-[0.9375rem] font-bold text-charcoal">
                      {item.label}
                    </span>
                    <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ash">
                      {item.detail}
                    </span>
                  </span>
                </motion.div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
