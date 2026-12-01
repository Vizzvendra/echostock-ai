import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Reveal, Section, SectionHeader, cx } from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'

/** Counts up to the DHL figure once, when the number scrolls into view. */
function CountUp({ to = 25, suffix = '%' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setValue(to)
      return
    }
    let frame
    const start = performance.now()
    const duration = 1400
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(eased * to))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduce, to])

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  )
}

export default function IndustryValidation() {
  return (
    <Section id="validation" tone="white" className="py-20 sm:py-24 lg:py-32">
      <div className="shell container-px">
        <SectionHeader
          eyebrow="Industry validation"
          title="Hands-free technology is already transforming warehouse operations."
          lead="EchoStock AI is new. The idea behind it is not — large logistics operators have been measuring the effect of hands-free, wearable technology on picking for years."
        />

        <Reveal y={30} className="mt-12">
          <figure className="overflow-hidden rounded-[1.5rem] border border-stone/80 bg-offwhite sm:rounded-[2rem]">
            <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
              {/* the figure */}
              <div className="flex flex-col justify-center gap-3 border-b border-stone/70 bg-forest p-8 text-ivory sm:p-10 lg:border-b-0 lg:border-r">
                <span className="type-eyebrow text-sage">Reported improvement</span>
                <span className="font-display text-[clamp(3.5rem,2rem+8vw,6rem)] font-extrabold leading-none text-ivory">
                  <CountUp to={25} />
                </span>
                <span className="text-[0.9375rem] leading-relaxed text-ivory/75">
                  improvement in picking efficiency
                </span>
                <span className="mt-4 h-px w-12 bg-ivory/25" aria-hidden="true" />
                <span className="text-[0.8125rem] leading-relaxed text-ivory/60">
                  DHL Supply Chain · Netherlands pilot · smart glasses and augmented reality
                </span>
              </div>

              {/* the context */}
              <div className="flex flex-col justify-center gap-6 p-8 sm:p-10">
                <Icon name="quote" className="h-7 w-7 text-sage-deep" strokeWidth={1.6} />
                <blockquote className="font-display text-[1.125rem] font-semibold leading-relaxed text-charcoal sm:text-[1.3125rem]">
                  DHL Supply Chain reported a 25% improvement in picking efficiency in its
                  Netherlands pilot using smart glasses and augmented reality.
                </blockquote>
                <figcaption className="text-[0.8125rem] text-ash">
                  Reported by DHL Supply Chain. Cited here as external industry evidence that
                  hands-free wearables change warehouse picking performance.
                </figcaption>

                <div className="flex items-start gap-3 rounded-2xl border border-stone bg-white p-4 sm:p-5">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sand text-charcoal">
                    <Icon name="shield" className="h-4 w-4" strokeWidth={1.9} />
                  </span>
                  <p className="text-[0.8125rem] leading-relaxed text-ash">
                    <span className="font-semibold text-charcoal">
                      To be clear about what this is and is not:
                    </span>{' '}
                    this result belongs to DHL Supply Chain, not to EchoStock AI. DHL is not a
                    customer of EchoStock AI, EchoStock AI has not measured a 25% improvement, and
                    no performance claim is being made for this product on the basis of it.
                  </p>
                </div>
              </div>
            </div>
          </figure>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              {
                icon: 'hand',
                title: 'Hands stay on the work',
                body: 'The common thread across every wearable pilot in logistics.',
              },
              {
                icon: 'eye',
                title: 'Attention stays on the aisle',
                body: 'No screen to look down at between one pick and the next.',
              },
              {
                icon: 'clipboard',
                title: 'Records get captured in the moment',
                body: 'Data entered at the rack is data that is still accurate.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2.5 rounded-2xl border border-stone/80 bg-white p-5"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-sage/25 text-forest">
                  <Icon name={item.icon} className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.8} />
                </span>
                <span className="text-[0.875rem] font-semibold text-charcoal">{item.title}</span>
                <span className="text-[0.8125rem] leading-relaxed text-ash">{item.body}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
