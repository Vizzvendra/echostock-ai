import { motion, useReducedMotion } from 'framer-motion'
import { USE_CASES } from '../../data/site.js'
import {
  LocationChip,
  Reveal,
  Section,
  SectionHeader,
  cx,
} from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'
import Visual from '../scenes/Visual.jsx'

const SLOTS = {
  find: 'case-rack',
  update: 'case-voice-update',
  identify: 'case-barcode',
  expiry: 'case-expiry',
  dispatch: 'case-dispatch',
}

/** Worker / assistant exchange, rendered as a readable transcript. */
function Dialogue({ lines, tone = 'light', compact = false }) {
  const dark = tone === 'dark'

  return (
    <ul className={cx('flex flex-col', compact ? 'gap-2.5' : 'gap-3')}>
      {lines.map((line, i) => {
        if (line.from === 'note') {
          return (
            <li
              key={i}
              className={cx(
                'flex items-center gap-2 pl-1 text-[0.8125rem] italic',
                dark ? 'text-ivory/55' : 'text-ash'
              )}
            >
              <Icon name="camera" className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
              {line.text}
            </li>
          )
        }

        const isEcho = line.from === 'echo'
        return (
          <li key={i} className="flex items-start gap-2.5">
            <span
              className={cx(
                'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full',
                isEcho
                  ? dark
                    ? 'bg-sage/25 text-sage'
                    : 'bg-forest text-sage'
                  : dark
                    ? 'bg-ivory/12 text-ivory/70'
                    : 'bg-sand text-ash'
              )}
            >
              <Icon name={isEcho ? 'waves' : 'mic'} className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
            <div className="min-w-0 flex-1">
              <span
                className={cx(
                  'block text-[0.625rem] font-semibold uppercase tracking-[0.16em]',
                  isEcho
                    ? dark
                      ? 'text-sage'
                      : 'text-forest'
                    : dark
                      ? 'text-ivory/45'
                      : 'text-ash'
                )}
              >
                {isEcho ? 'EchoStock AI' : 'Worker'}
              </span>
              <p
                className={cx(
                  'mt-0.5 text-[0.9375rem] leading-relaxed',
                  isEcho
                    ? dark
                      ? 'font-medium text-ivory'
                      : 'font-medium text-charcoal'
                    : dark
                      ? 'text-ivory/70'
                      : 'text-ash'
                )}
              >
                {line.text}
              </p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Benefit({ text, tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <div
      className={cx(
        'flex items-start gap-2.5 rounded-xl px-3.5 py-3',
        dark ? 'bg-ivory/10' : 'bg-sage/20'
      )}
    >
      <Icon
        name="zap"
        className={cx('mt-px h-4 w-4 shrink-0', dark ? 'text-sage' : 'text-forest')}
        strokeWidth={2}
      />
      <span
        className={cx(
          'text-[0.8125rem] font-medium leading-snug',
          dark ? 'text-ivory/85' : 'text-forest'
        )}
      >
        {text}
      </span>
    </div>
  )
}

function CaseLabel({ item, tone = 'light' }) {
  const dark = tone === 'dark'
  return (
    <div className="flex items-center gap-3">
      <span
        className={cx(
          'font-display text-[0.8125rem] font-extrabold tabular-nums',
          dark ? 'text-sage' : 'text-sage-deep'
        )}
      >
        {item.index}
      </span>
      <span className={cx('h-px w-6', dark ? 'bg-ivory/25' : 'bg-stone')} aria-hidden="true" />
      <span className={cx('type-eyebrow', dark ? 'text-ivory/60' : 'text-ash')}>
        {item.kicker}
      </span>
    </div>
  )
}

/** Scenario 1 gets a full editorial spread: this is the differentiator. */
function FeaturedCase({ item }) {
  const reduce = useReducedMotion()
  const answer = item.dialogue.find((line) => line.location)

  return (
    <Reveal y={34}>
      <article className="overflow-hidden rounded-[1.5rem] border border-forest bg-forest text-ivory shadow-lift sm:rounded-[2rem]">
        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:min-h-[34rem]">
            <motion.div
              className="h-full w-full"
              initial={reduce ? false : { scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Visual slot={SLOTS[item.id]} />
            </motion.div>
          </div>

          <div className="flex flex-col justify-center gap-6 p-6 sm:p-9 lg:p-10">
            <CaseLabel item={item} tone="dark" />
            <h3 className="type-h3 font-semibold text-ivory">{item.title}</h3>

            <Dialogue lines={item.dialogue} tone="dark" />

            {answer?.location && (
              <div>
                <span className="type-eyebrow text-sage">The answer, every time</span>
                <LocationChip location={answer.location} tone="dark" className="mt-3 w-full" />
              </div>
            )}

            <Benefit text={item.benefit} tone="dark" />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

/** Scenarios 2 and 3: image above, transcript below. */
function StackedCase({ item, delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <Reveal y={30} delay={delay}>
      <article className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-stone/80 bg-white shadow-soft transition-shadow duration-500 hover:shadow-card sm:rounded-[1.75rem]">
        <div className="aspect-[16/10] w-full overflow-hidden bg-offwhite">
          <motion.div
            className="h-full w-full"
            whileHover={reduce ? undefined : { scale: 1.05 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Visual slot={SLOTS[item.id]} />
          </motion.div>
        </div>
        <div className="flex flex-1 flex-col gap-5 p-6 sm:p-7">
          <CaseLabel item={item} />
          <h3 className="font-display text-[1.25rem] font-bold leading-snug text-charcoal">
            {item.title}
          </h3>
          <Dialogue lines={item.dialogue} compact />
          <div className="mt-auto pt-1">
            <Benefit text={item.benefit} />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

/** Scenarios 4 and 5: horizontal rows, a third treatment for visual rhythm. */
function RowCase({ item, delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <Reveal y={26} delay={delay}>
      <article className="group grid h-full overflow-hidden rounded-[1.5rem] border border-stone/80 bg-offwhite shadow-soft transition-shadow duration-500 hover:shadow-card sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:rounded-[1.75rem]">
        <div className="aspect-[16/10] w-full overflow-hidden bg-white sm:aspect-auto sm:min-h-[16rem]">
          <motion.div
            className="h-full w-full"
            whileHover={reduce ? undefined : { scale: 1.05 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Visual slot={SLOTS[item.id]} />
          </motion.div>
        </div>
        <div className="flex flex-col gap-4 p-5 sm:p-6">
          <CaseLabel item={item} />
          <h3 className="font-display text-[1.125rem] font-bold leading-snug text-charcoal">
            {item.title}
          </h3>
          <Dialogue lines={item.dialogue} compact />
          <div className="mt-auto pt-1">
            <Benefit text={item.benefit} />
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function WarehouseUseCases() {
  const [featured, ...rest] = USE_CASES
  const stacked = rest.slice(0, 2)
  const rows = rest.slice(2)

  return (
    <Section id="use-cases" tone="white" className="py-20 sm:py-24 lg:py-32">
      <div className="shell container-px">
        <SectionHeader
          eyebrow="In the warehouse"
          title="Five things your team will actually do with it."
          lead="Not a feature list. These are the exchanges that happen on the floor, in the order a shift tends to need them."
        />

        <div className="mt-12 flex flex-col gap-6 lg:gap-8">
          <FeaturedCase item={featured} />

          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {stacked.map((item, i) => (
              <StackedCase key={item.id} item={item} delay={i * 0.08} />
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            {rows.map((item, i) => (
              <RowCase key={item.id} item={item} delay={i * 0.08} />
            ))}
          </div>
        </div>

        <Reveal delay={0.08}>
          <p className="mt-10 flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-ash">
            <Icon name="shield" className="mt-px h-4 w-4 shrink-0 text-sage-deep" />
            Location answers depend on accurate warehouse inventory and location data. QR-coded
            rack labels can be used to verify that a physical storage position matches the record.
            The glasses do not independently know your warehouse layout.
          </p>
        </Reveal>
      </div>
    </Section>
  )
}
