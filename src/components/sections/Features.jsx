import { motion, useReducedMotion } from 'framer-motion'
import { FEATURES } from '../../data/site.js'
import {
  Badge,
  LocationChip,
  Reveal,
  Section,
  SectionHeader,
  Stagger,
  StaggerItem,
  cx,
} from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'
import Visual from '../scenes/Visual.jsx'

/** Column spans that break up the grid so it never reads as six equal boxes. */
const SPAN = {
  identify: 'lg:col-span-3',
  'voice-inventory': 'lg:col-span-3',
  expiry: 'lg:col-span-2',
  dispatch: 'lg:col-span-2',
  insights: 'lg:col-span-2',
}

/** A small decorative diagram unique to each supporting feature. */
function FeatureGlyph({ id }) {
  const common = 'h-full w-full'
  if (id === 'identify') {
    return (
      <svg viewBox="0 0 220 96" className={common} aria-hidden="true">
        <rect x="8" y="14" width="86" height="68" rx="8" fill="#EAE5DA" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x={20 + i * 9} y="30" width={i % 3 === 0 ? 4 : 2} height="36" fill="#292D2A" opacity="0.65" />
        ))}
        <g stroke="#354B40" strokeWidth="2.5" fill="none" strokeLinecap="round">
          <path d="M112 26v-8h10" />
          <path d="M204 26v-8h-10" />
          <path d="M112 70v8h10" />
          <path d="M204 70v8h-10" />
        </g>
        <rect x="122" y="34" width="72" height="8" rx="4" fill="#A8B5A0" />
        <rect x="122" y="50" width="48" height="8" rx="4" fill="#D8D2C7" />
      </svg>
    )
  }
  if (id === 'voice-inventory') {
    return (
      <svg viewBox="0 0 220 96" className={common} aria-hidden="true">
        {[...Array(22)].map((_, i) => {
          const h = 10 + Math.abs(Math.sin(i * 0.9)) * 52
          return (
            <rect
              key={i}
              x={10 + i * 9}
              y={48 - h / 2}
              width="4"
              height={h}
              rx="2"
              fill={i % 4 === 0 ? '#354B40' : '#A8B5A0'}
              opacity={i % 4 === 0 ? 0.9 : 0.55}
            />
          )
        })}
      </svg>
    )
  }
  if (id === 'expiry') {
    return (
      <svg viewBox="0 0 220 96" className={common} aria-hidden="true">
        <rect x="14" y="16" width="192" height="64" rx="10" fill="#F5F3EE" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="26" y={26 + i * 18} width={120 - i * 26} height="9" rx="4.5" fill="#D8D2C7" />
            <rect x="26" y={26 + i * 18} width={(120 - i * 26) * (i === 0 ? 0.9 : 0.45)} height="9" rx="4.5" fill={i === 0 ? '#354B40' : '#A8B5A0'} />
          </g>
        ))}
        <text x="166" y="38" fontFamily="Manrope, sans-serif" fontSize="15" fontWeight="800" fill="#354B40">
          15d
        </text>
      </svg>
    )
  }
  if (id === 'dispatch') {
    return (
      <svg viewBox="0 0 220 96" className={common} aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx="30" cy={24 + i * 24} r="9" fill={i === 2 ? '#D8D2C7' : '#354B40'} />
            {i !== 2 ? (
              <path d={`M25.5 ${24 + i * 24} l3.5 3.5 l6 -7`} stroke="#FAF9F6" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            ) : (
              <path d={`M26.5 ${20 + i * 24} l7 7 M33.5 ${20 + i * 24} l-7 7`} stroke="#292D2A" strokeWidth="2.2" strokeLinecap="round" />
            )}
            <rect x="50" y={19 + i * 24} width={130 - i * 30} height="10" rx="5" fill="#EAE5DA" />
          </g>
        ))}
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 220 96" className={common} aria-hidden="true">
      {[0.35, 0.6, 0.45, 0.8, 0.55, 0.95].map((v, i) => (
        <rect
          key={i}
          x={22 + i * 32}
          y={84 - v * 64}
          width="20"
          height={v * 64}
          rx="5"
          fill={i === 5 ? '#354B40' : '#A8B5A0'}
          opacity={i === 5 ? 1 : 0.5}
        />
      ))}
      <line x1="14" y1="86" x2="206" y2="86" stroke="#D8D2C7" strokeWidth="2" />
    </svg>
  )
}

/** Smart Location Tracking gets a full spread of its own. */
function LocationFeature({ feature }) {
  const reduce = useReducedMotion()
  return (
    <Reveal y={32}>
      <article className="overflow-hidden rounded-[1.5rem] border border-stone/80 bg-white shadow-card sm:rounded-[2rem]">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="flex flex-col justify-center gap-6 p-6 sm:p-9 lg:p-11">
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="forest">Most used capability</Badge>
              <span className="flex items-center gap-2 text-[0.75rem] text-ash">
                <Icon name="pin" className="h-3.5 w-3.5 text-sage-deep" />
                Feature 01 of 06
              </span>
            </div>

            <h3 className="type-h2 font-semibold text-charcoal">{feature.title}</h3>
            <p className="max-w-[48ch] text-[1rem] leading-relaxed text-ash">{feature.body}</p>

            <div>
              <span className="type-eyebrow text-forest">What the worker hears</span>
              <LocationChip
                location={{ row: '3', column: 'B', rack: 'B4', stock: '250 units' }}
                className="mt-3 w-full max-w-[32rem]"
                animate={false}
              />
            </div>

            <p className="flex items-start gap-2.5 rounded-xl bg-offwhite p-4 text-[0.8125rem] leading-relaxed text-ash">
              <Icon name="shield" className="mt-px h-4 w-4 shrink-0 text-sage-deep" />
              {feature.detail}
            </p>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden bg-offwhite lg:aspect-auto lg:min-h-[34rem]">
            <motion.div
              className="h-full w-full"
              initial={reduce ? false : { scale: 1.07 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <Visual slot="feature-location" />
            </motion.div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function FeatureCard({ feature }) {
  return (
    <StaggerItem className={cx('h-full', SPAN[feature.id])}>
      <article className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-stone/80 bg-white p-6 shadow-soft transition-shadow duration-500 hover:shadow-card sm:rounded-[1.5rem] sm:p-7">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-sage/25 text-forest transition-colors duration-300 group-hover:bg-sage/45">
          <Icon name={feature.icon} className="h-5 w-5" strokeWidth={1.8} />
        </span>
        <h3 className="mt-5 font-display text-[1.125rem] font-bold leading-snug text-charcoal">
          {feature.title}
        </h3>
        <p className="mt-2.5 text-[0.875rem] leading-relaxed text-ash">{feature.body}</p>
        <div className="mt-6 h-[4.5rem] overflow-hidden rounded-xl bg-offwhite p-2 transition-colors duration-500 group-hover:bg-sand/70">
          <FeatureGlyph id={feature.id} />
        </div>
      </article>
    </StaggerItem>
  )
}

export default function Features() {
  const location = FEATURES.find((f) => f.id === 'location')
  const others = FEATURES.filter((f) => f.id !== 'location')

  return (
    <Section id="features" tone="ivory" className="py-20 sm:py-24 lg:py-32">
      <div className="shell container-px">
        <SectionHeader
          eyebrow="Capabilities"
          title="Everything your warehouse team needs."
          lead="Six capabilities, built around one idea: the person doing the physical work should never have to stop doing it to get an answer."
        />

        <div className="mt-12 flex flex-col gap-6 lg:gap-8">
          {location && <LocationFeature feature={location} />}

          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-7" step={0.08}>
            {others.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  )
}
