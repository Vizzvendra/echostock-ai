import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { PROBLEMS } from '../../data/site.js'
import { Reveal, Section, SectionHeader, cx } from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'
import Visual from '../scenes/Visual.jsx'

const SLOTS = {
  finding: 'problem-searching',
  updates: 'problem-manual',
  accuracy: 'problem-accuracy',
}

/** One problem, told as an image-and-text spread that alternates sides. */
function ProblemRow({ problem, index }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const flipped = index % 2 === 1

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  // Gentle parallax on the artwork only; the text never moves.
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-4%', '4%'])

  return (
    <div
      ref={ref}
      className={cx(
        'grid items-center gap-8 lg:grid-cols-2 lg:gap-14',
        flipped && 'lg:[&>*:first-child]:order-2'
      )}
    >
      <Reveal y={30}>
        <div className="relative overflow-hidden rounded-[1.5rem] border border-stone/80 bg-offwhite shadow-card sm:rounded-[1.75rem]">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <motion.div style={{ y }} className="h-[108%] w-full">
              <Visual slot={SLOTS[problem.id]} />
            </motion.div>
          </div>
          <span className="pointer-events-none absolute left-5 top-5 inline-flex items-center rounded-full border border-stone/70 bg-white/90 px-3 py-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-forest backdrop-blur">
            {problem.stat}
          </span>
        </div>
      </Reveal>

      <div className={cx('flex flex-col', flipped && 'lg:pr-6')}>
        <Reveal delay={0.08}>
          <span className="font-display text-[3.5rem] font-extrabold leading-none text-sand sm:text-[4.5rem]">
            {String(index + 1).padStart(2, '0')}
          </span>
        </Reveal>
        <Reveal delay={0.12}>
          <h3 className="type-h3 mt-2 font-semibold text-charcoal">{problem.title}</h3>
        </Reveal>
        <Reveal delay={0.18}>
          <p className="mt-4 max-w-[50ch] text-[1rem] leading-relaxed text-ash">{problem.body}</p>
        </Reveal>
      </div>
    </div>
  )
}

export default function ProblemSection() {
  return (
    <Section id="problem" tone="offwhite" className="py-20 sm:py-24 lg:py-32">
      <div className="shell container-px">
        <SectionHeader
          eyebrow="The daily reality"
          title="Your team should spend less time searching and more time moving inventory."
          lead="None of this is dramatic. It is small friction, repeated hundreds of times a shift, and it is where the hours go."
        />

        <div className="mt-14 flex flex-col gap-16 sm:gap-20 lg:gap-24">
          {PROBLEMS.map((problem, i) => (
            <ProblemRow key={problem.id} problem={problem} index={i} />
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-16 flex flex-col items-start gap-4 rounded-[1.5rem] border border-stone/80 bg-white p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sage/30 text-forest">
              <Icon name="sparkle" className="h-5 w-5" strokeWidth={1.8} />
            </span>
            <p className="text-[0.9375rem] leading-relaxed text-charcoal">
              Every one of these problems has the same shape: the information the worker needs is
              in a system they cannot reach without stopping what they are doing.{' '}
              <span className="font-medium">That is the gap EchoStock AI closes.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
