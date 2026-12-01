import { BRAND } from '../../data/site.js'
import { useCommerce } from '../../context/EnquiryContext.jsx'
import { Button, Reveal, Section, cx } from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'

const INCLUDED = [
  {
    icon: 'glasses',
    title: 'Dash Echo Smart Glasses',
    body: 'The wearable: microphones, camera and open-ear speakers, one pair per worker.',
  },
  {
    icon: 'cpu',
    title: 'EchoStock AI assistant',
    body: 'Voice and snapshot handling, product matching and the location logic.',
  },
  {
    icon: 'database',
    title: 'Connection to your inventory system',
    body: 'Reads and writes the records you already keep, rather than replacing them.',
  },
]

export default function PurchaseSection() {
  const { open: openEnquiry, openCheckout } = useCommerce()

  return (
    <Section id="contact" tone="ivory" className="py-20 sm:py-24 lg:py-32">
      <div className="shell container-px">
        <Reveal y={32}>
          <div className="relative overflow-hidden rounded-[1.5rem] bg-forest text-ivory shadow-lift sm:rounded-[2.25rem]">
            {/* quiet decorative field, no glow */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.18]">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(250,249,246,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(250,249,246,0.35) 1px, transparent 1px)',
                  backgroundSize: '64px 64px',
                  maskImage: 'radial-gradient(ellipse 70% 70% at 80% 0%, #000 10%, transparent 70%)',
                }}
              />
            </div>

            <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:p-14">
              <div className="flex flex-col items-start">
                <span className="type-eyebrow text-sage">Get started</span>
                <h2 className="type-h2 mt-4 max-w-[18ch] font-semibold text-ivory">
                  Ready to make your warehouse smarter?
                </h2>
                <p className="type-lead mt-5 max-w-[46ch] text-ivory/70">
                  Bring hands-free AI assistance to your warehouse operations with{' '}
                  {BRAND.shortName} powered by {BRAND.hardware}.
                </p>

                <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <Button
                    variant="sage"
                    size="lg"
                    icon="arrow-right"
                    onClick={() => openCheckout(1)}
                    className="w-full sm:w-auto"
                  >
                    Buy Now
                  </Button>
                  <Button
                    variant="light"
                    size="lg"
                    onClick={() => openEnquiry('demo')}
                    className="w-full sm:w-auto"
                  >
                    Request a Demo
                  </Button>
                </div>

                <p className="mt-6 flex max-w-[48ch] items-start gap-2.5 text-[0.75rem] leading-relaxed text-ivory/55">
                  <Icon name="shield" className="mt-px h-4 w-4 shrink-0 text-sage" />
                  This is a prototype built for a hiring assignment. Buy Now opens a
                  demonstration checkout: no payment gateway, no card collection and nothing
                  charged. Volume pricing depends on team size, warehouse count and how your
                  inventory system is integrated.
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <span className="type-eyebrow text-sage">What you are buying</span>
                {INCLUDED.map((item) => (
                  <div
                    key={item.title}
                    className={cx(
                      'flex items-start gap-3.5 rounded-2xl border border-ivory/15 bg-ivory/[0.07] p-4 backdrop-blur-sm sm:p-5'
                    )}
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sage/20 text-sage">
                      <Icon name={item.icon} className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.85} />
                    </span>
                    <span>
                      <span className="block text-[0.9375rem] font-semibold text-ivory">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[0.8125rem] leading-relaxed text-ivory/65">
                        {item.body}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
