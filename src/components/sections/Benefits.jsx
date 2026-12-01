import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { BENEFITS } from '../../data/site.js'
import {
  Section,
  SectionHeader,
  Stagger,
  StaggerItem,
  cx,
} from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'
import Visual from '../scenes/Visual.jsx'

export default function Benefits() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-5%', '5%'])

  return (
    <Section id="benefits" tone="offwhite" className="py-20 sm:py-24 lg:py-32">
      <div className="shell container-px">
        <SectionHeader
          eyebrow="The payoff"
          title="Less searching. Less switching. More efficient operations."
          lead="The gains are not exotic. They come from removing the small interruptions that sit between a worker and the information they need."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          {/* supporting imagery */}
          <div
            ref={ref}
            className="relative overflow-hidden rounded-[1.5rem] border border-stone/80 bg-white shadow-card sm:rounded-[2rem] lg:sticky lg:top-28 lg:self-start"
          >
            <div className="aspect-[4/3] w-full overflow-hidden lg:aspect-[4/5]">
              <motion.div style={{ y }} className="h-[110%] w-full">
                <Visual slot="benefits-floor" />
              </motion.div>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/55 to-transparent p-5 sm:p-6">
              <p className="max-w-[26ch] font-display text-[1.0625rem] font-bold leading-snug text-ivory">
                Both hands on the stock. The answers come to the worker.
              </p>
            </div>
          </div>

          {/* benefit list */}
          <Stagger className="grid gap-4 sm:grid-cols-2 sm:gap-5" step={0.07}>
            {BENEFITS.map((benefit, i) => (
              <StaggerItem key={benefit.id} className="h-full">
                <div
                  className={cx(
                    'group flex h-full flex-col gap-3 rounded-[1.25rem] border p-5 transition-all duration-500 sm:p-6',
                    i === 1
                      ? 'border-forest bg-forest text-ivory shadow-card'
                      : 'border-stone/80 bg-white hover:-translate-y-0.5 hover:shadow-card'
                  )}
                >
                  <span
                    className={cx(
                      'grid h-10 w-10 place-items-center rounded-full',
                      i === 1 ? 'bg-sage/25 text-sage' : 'bg-sage/25 text-forest'
                    )}
                  >
                    <Icon name={benefit.icon} className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.85} />
                  </span>
                  <h3
                    className={cx(
                      'font-display text-[1rem] font-bold leading-snug',
                      i === 1 ? 'text-ivory' : 'text-charcoal'
                    )}
                  >
                    {benefit.title}
                  </h3>
                  <p
                    className={cx(
                      'text-[0.8125rem] leading-relaxed',
                      i === 1 ? 'text-ivory/75' : 'text-ash'
                    )}
                  >
                    {benefit.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  )
}
