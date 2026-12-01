import { motion, useReducedMotion } from 'framer-motion'
import {
  Reveal,
  Section,
  SectionHeader,
  Stagger,
  StaggerItem,
  cx,
} from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'

const FLOW = [
  {
    id: 'glasses',
    icon: 'glasses',
    kicker: 'Hardware',
    title: 'Dash Echo Glasses',
    body: 'The worker speaks, or takes a snapshot of a label. Mics and camera in, open-ear speakers out.',
    tone: 'light',
  },
  {
    id: 'ai',
    icon: 'cpu',
    kicker: 'EchoStock AI',
    title: 'AI processing',
    body: 'The request is interpreted, matched to a product and turned into a query or a proposed change.',
    tone: 'accent',
  },
  {
    id: 'wms',
    icon: 'database',
    kicker: 'Your systems',
    title: 'Warehouse inventory system',
    body: 'Your existing records are read, and confirmed updates are written back to them.',
    tone: 'light',
  },
  {
    id: 'audio',
    icon: 'audio',
    kicker: 'Back to the floor',
    title: 'Audio response',
    body: 'The answer is spoken: the exact location, the stock on hand, or the confirmation.',
    tone: 'light',
  },
]

function Connector({ vertical = false }) {
  const reduce = useReducedMotion()
  return (
    <div
      aria-hidden="true"
      className={cx(
        'relative flex shrink-0 items-center justify-center',
        vertical ? 'h-10 w-full lg:hidden' : 'hidden h-full w-10 lg:flex'
      )}
    >
      <span
        className={cx(
          'absolute bg-stone',
          vertical ? 'h-full w-px' : 'h-px w-full'
        )}
      />
      {!reduce && (
        <motion.span
          className="absolute h-1.5 w-1.5 rounded-full bg-forest"
          animate={vertical ? { y: [-18, 18], opacity: [0, 1, 0] } : { x: [-18, 18], opacity: [0, 1, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      <Icon
        name="chevron"
        className={cx(
          'relative h-3.5 w-3.5 bg-ivory text-ash',
          vertical && 'rotate-90'
        )}
        strokeWidth={2.2}
      />
    </div>
  )
}

function FlowNode({ node }) {
  const accent = node.tone === 'accent'
  return (
    <StaggerItem className="w-full lg:flex-1">
      <div
        className={cx(
          'flex h-full flex-col rounded-2xl border p-5 transition-shadow duration-500',
          accent
            ? 'border-forest bg-forest text-ivory shadow-card'
            : 'border-stone/80 bg-white text-charcoal shadow-soft'
        )}
      >
        <span
          className={cx(
            'grid h-10 w-10 place-items-center rounded-full',
            accent ? 'bg-sage/25 text-sage' : 'bg-offwhite text-forest'
          )}
        >
          <Icon name={node.icon} className="h-5 w-5" strokeWidth={1.8} />
        </span>
        <span
          className={cx('type-eyebrow mt-4', accent ? 'text-sage' : 'text-ash')}
        >
          {node.kicker}
        </span>
        <h3
          className={cx(
            'mt-1.5 font-display text-[1.0625rem] font-bold leading-snug',
            accent ? 'text-ivory' : 'text-charcoal'
          )}
        >
          {node.title}
        </h3>
        <p
          className={cx(
            'mt-2.5 text-[0.8125rem] leading-relaxed',
            accent ? 'text-ivory/75' : 'text-ash'
          )}
        >
          {node.body}
        </p>
      </div>
    </StaggerItem>
  )
}

export default function SolutionSection() {
  return (
    <Section id="solution" tone="ivory" className="py-20 sm:py-24 lg:py-32">
      <div className="shell container-px">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-16">
          <SectionHeader
            eyebrow="The solution"
            title="Meet your warehouse's new AI assistant."
            lead="EchoStock AI is the layer between the glasses your team wears and the inventory system you already run. The glasses are the hardware. EchoStock AI is the product doing the work."
          />
          <Reveal delay={0.14}>
            <div className="rounded-2xl border border-stone/80 bg-white p-5 sm:p-6">
              <p className="text-[0.875rem] leading-relaxed text-ash">
                <span className="font-semibold text-charcoal">To be precise:</span> EchoStock AI is
                an interface to an existing warehouse inventory system, not a replacement for your
                WMS. It reads and writes the records you already keep, which is also why the
                quality of your location data decides the quality of the answers.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="mt-14">
          <div className="rounded-[1.75rem] border border-stone/80 bg-offwhite p-5 sm:p-8">
            <Stagger
              className="flex flex-col items-stretch lg:flex-row lg:items-stretch"
              step={0.12}
            >
              {FLOW.map((node, i) => (
                <div key={node.id} className="contents">
                  <FlowNode node={node} />
                  {i < FLOW.length - 1 && (
                    <>
                      <Connector vertical />
                      <Connector />
                    </>
                  )}
                </div>
              ))}
            </Stagger>

            {/* the loop back to the worker */}
            <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white px-4 py-3.5 sm:px-5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sage/30 text-forest">
                <Icon name="refresh" className="h-4 w-4" strokeWidth={1.9} />
              </span>
              <p className="text-[0.8125rem] leading-relaxed text-ash">
                The whole loop happens while the worker keeps walking. Nothing is written to your
                inventory system until EchoStock AI has read the change back and heard a
                confirmation.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
