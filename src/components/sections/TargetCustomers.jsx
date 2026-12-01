import { motion, useReducedMotion } from 'framer-motion'
import { CUSTOMERS } from '../../data/site.js'
import {
  Reveal,
  Section,
  SectionHeader,
  Stagger,
  StaggerItem,
  cx,
} from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'
import Visual from '../scenes/Visual.jsx'

const SLOTS = {
  owners: 'customer-owner',
  managers: 'customer-manager',
  pickers: 'customer-picker',
}

const ROLE_ICON = {
  owners: 'building',
  managers: 'clipboard',
  pickers: 'users',
}

function CustomerCard({ customer, featured }) {
  const reduce = useReducedMotion()

  return (
    <StaggerItem className="h-full">
      <article
        className={cx(
          'group flex h-full flex-col overflow-hidden rounded-[1.5rem] border transition-shadow duration-500 sm:rounded-[1.75rem]',
          featured
            ? 'border-forest bg-forest text-ivory shadow-lift'
            : 'border-stone/80 bg-white text-charcoal shadow-soft hover:shadow-card'
        )}
      >
        <div
          className={cx(
            'relative w-full overflow-hidden',
            featured ? 'aspect-[16/11]' : 'aspect-[16/10]'
          )}
        >
          <motion.div
            className="h-full w-full"
            whileHover={reduce ? undefined : { scale: 1.06 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Visual slot={SLOTS[customer.id]} />
          </motion.div>
          {featured && (
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-forest to-transparent" />
          )}
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <span
            className={cx(
              'grid h-10 w-10 place-items-center rounded-full',
              featured ? 'bg-sage/25 text-sage' : 'bg-sage/25 text-forest'
            )}
          >
            <Icon name={ROLE_ICON[customer.id]} className="h-5 w-5" strokeWidth={1.8} />
          </span>

          <h3
            className={cx(
              'type-h3 mt-4 font-semibold',
              featured ? 'text-ivory' : 'text-charcoal'
            )}
          >
            {customer.role}
          </h3>
          <p
            className={cx(
              'mt-3 text-[0.9375rem] leading-relaxed',
              featured ? 'text-ivory/75' : 'text-ash'
            )}
          >
            {customer.summary}
          </p>

          <ul
            className={cx(
              'mt-6 flex flex-1 flex-col gap-3 border-t pt-5',
              featured ? 'border-ivory/15' : 'border-stone/70'
            )}
          >
            {customer.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Icon
                  name="check"
                  className={cx(
                    'mt-0.5 h-4 w-4 shrink-0',
                    featured ? 'text-sage' : 'text-sage-deep'
                  )}
                  strokeWidth={2.4}
                />
                <span
                  className={cx(
                    'text-[0.875rem] leading-snug',
                    featured ? 'text-ivory/80' : 'text-ash'
                  )}
                >
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </StaggerItem>
  )
}

export default function TargetCustomers() {
  return (
    <Section id="who-its-for" tone="ivory" className="py-20 sm:py-24 lg:py-32">
      <div className="shell container-px">
        <SectionHeader
          eyebrow="Who it's for"
          title="Built for the people who keep warehouses moving."
          lead="Small and medium food, grocery and FMCG distribution warehouses, where the difference between a good day and a bad one is how quickly the team can find, verify and record stock."
        />

        <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-7" step={0.1}>
          {CUSTOMERS.map((customer) => (
            <CustomerCard
              key={customer.id}
              customer={customer}
              featured={customer.id === 'managers'}
            />
          ))}
        </Stagger>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-stone/70 bg-white/60 px-5 py-4">
            <span className="type-eyebrow text-ash">Typical settings</span>
            {['Food distribution', 'Grocery distribution', 'FMCG warehousing', 'Picking and dispatch teams'].map(
              (item) => (
                <span key={item} className="flex items-center gap-2 text-[0.8125rem] text-charcoal">
                  <span className="h-1 w-1 rounded-full bg-sage-deep" aria-hidden="true" />
                  {item}
                </span>
              )
            )}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
