import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { STEPS } from '../../data/site.js'
import { Reveal, Section, SectionHeader, cx } from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'

function StepCard({ step, index, total }) {
  const isQuote = index === 0 || index === 2

  return (
    <div className="relative flex flex-1 flex-col gap-4 pl-14 lg:pl-0 lg:pt-16">
      {/* node marker */}
      <span className="absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full border border-stone bg-white text-forest shadow-soft lg:left-0 lg:top-[0.9rem] lg:-translate-y-1/2">
        <Icon name={step.icon} className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.9} />
      </span>

      <div className="flex items-center gap-2.5">
        <span className="font-display text-[0.75rem] font-extrabold tabular-nums text-sage-deep">
          {String(index + 1).padStart(2, '0')}
          <span className="text-stone"> / {String(total).padStart(2, '0')}</span>
        </span>
      </div>

      <h3 className="type-eyebrow text-forest">{step.label}</h3>

      <p
        className={cx(
          'font-display leading-snug text-charcoal',
          isQuote
            ? 'text-[1.0625rem] font-bold sm:text-[1.1875rem]'
            : 'text-[1.0625rem] font-bold sm:text-[1.1875rem]'
        )}
      >
        {isQuote ? `“${step.headline}”` : step.headline}
      </p>

      <p className="max-w-[38ch] text-[0.875rem] leading-relaxed text-ash">{step.body}</p>
    </div>
  )
}

export default function HowItWorks() {
  const ref = useRef(null)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 72%', 'end 65%'],
  })
  const raw = useSpring(scrollYProgress, { stiffness: 80, damping: 24, restDelta: 0.001 })
  const progress = useTransform(raw, (v) => (reduce ? 1 : v))

  return (
    <Section id="how-it-works" tone="ivory" className="py-20 sm:py-24 lg:py-32">
      <div className="shell container-px">
        <SectionHeader
          eyebrow="How it works"
          title="From voice command to warehouse action."
          lead="Four steps, start to finish, without the worker touching a screen."
        />

        <div ref={ref} className="relative mt-14">
          {/* vertical rail (mobile / tablet) */}
          <div aria-hidden="true" className="absolute bottom-6 left-5 top-2 w-px bg-stone lg:hidden">
            <motion.span
              className="block h-full w-full origin-top bg-forest"
              style={{ scaleY: progress }}
            />
          </div>

          {/* horizontal rail (desktop) */}
          <div aria-hidden="true" className="absolute left-5 right-5 top-[0.9rem] hidden h-px bg-stone lg:block">
            <motion.span
              className="block h-full w-full origin-left bg-forest"
              style={{ scaleX: progress }}
            />
          </div>

          <div className="flex flex-col gap-10 lg:flex-row lg:gap-8">
            {STEPS.map((step, i) => (
              <StepCard key={step.id} step={step} index={i} total={STEPS.length} />
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-14 grid gap-4 rounded-[1.5rem] border border-stone/80 bg-white p-6 sm:grid-cols-3 sm:p-7">
            {[
              {
                icon: 'mic',
                title: 'No app to open',
                body: 'The wake word is the whole interface.',
              },
              {
                icon: 'check',
                title: 'Nothing writes silently',
                body: 'Every change is read back before it is committed.',
              },
              {
                icon: 'database',
                title: 'Your data stays yours',
                body: 'EchoStock AI reads and writes your existing records.',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sage/25 text-forest">
                  <Icon name={item.icon} className="h-4 w-4" strokeWidth={1.9} />
                </span>
                <span>
                  <span className="block text-[0.875rem] font-semibold text-charcoal">
                    {item.title}
                  </span>
                  <span className="block text-[0.8125rem] leading-snug text-ash">{item.body}</span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
