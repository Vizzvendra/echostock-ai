import { useState } from 'react'
import { useCanRender3D } from '../../hooks/useEnvironment.js'
import { Badge, Button, Reveal, Section, SectionHeader, cx } from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'
import Visual from '../scenes/Visual.jsx'
import GlassesCanvas from '../three/LazyGlassesCanvas.jsx'

const SPECS = [
  {
    icon: 'mic',
    label: 'Noise-cancelling microphones',
    value: 'Pick up the "Hey Echo" wake word over forklifts and conveyors.',
  },
  {
    icon: 'camera',
    label: 'Camera',
    value: 'Captures still images of barcodes and pack labels. Not a video stream.',
  },
  {
    icon: 'audio',
    label: 'Open-ear speakers',
    value: 'Answers come through without sealing the ear, so the floor stays audible.',
  },
  {
    icon: 'glasses',
    label: 'Worn through the shift',
    value: 'Nothing to hold, nothing to put down and pick back up.',
  },
]

/**
 * The technical viewer.
 *
 * Grab it and throw it in any direction, with a spring return and a reset —
 * the opposite interaction to the single-axis hover turntable in the buy box,
 * and framed wide on a neutral studio sweep rather than cropped close.
 */
export default function HardwareDeepDive() {
  const { enabled: can3D, prefersReducedMotion } = useCanRender3D()
  const [resetKey, setResetKey] = useState(0)

  return (
    <Section id="hardware" tone="offwhite" className="py-20 sm:py-24 lg:py-28">
      <div className="shell container-px">
        <SectionHeader
          eyebrow="Hardware, up close"
          title="Turn it over before you buy it."
          lead="The whole device, from any angle, with the parts that do the work called out."
        />

        <Reveal y={28} className="mt-10">
          <div className="overflow-hidden rounded-[1.5rem] border border-stone/80 bg-white shadow-card sm:rounded-[2rem]">
            {/* specs on the left, viewer on the right — the mirror of the
                buy box above, so the two sections do not read as a pair */}
            <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
              <div className="flex flex-col justify-center gap-6 border-b border-stone/70 p-6 sm:p-9 lg:border-b-0 lg:border-r">
                <ul className="flex flex-col gap-5">
                  {SPECS.map((spec, i) => (
                    <li key={spec.label} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest font-display text-[0.6875rem] font-bold text-sage">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>
                        <span className="flex items-center gap-2 text-[0.9375rem] font-semibold text-charcoal">
                          <Icon name={spec.icon} className="h-4 w-4 text-sage-deep" strokeWidth={1.9} />
                          {spec.label}
                        </span>
                        <span className="mt-1 block text-[0.8125rem] leading-relaxed text-ash">
                          {spec.value}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="flex items-start gap-2 rounded-xl bg-offwhite p-3.5 text-[0.75rem] leading-relaxed text-ash">
                  <Icon name="shield" className="mt-px h-4 w-4 shrink-0 text-sage-deep" />
                  {can3D
                    ? 'This is an interactive 3D rendering of the described hardware, built for the prototype. It is replaced by the official Dash Echo product photography and model when those assets are supplied.'
                    : 'Shown as a still presentation on this device. It is a rendering of the described hardware, not a photograph, and is replaced by the official Dash Echo product photography when supplied.'}
                </p>
              </div>

              <div
                className={cx(
                  'relative aspect-[4/3] w-full lg:aspect-auto lg:min-h-[32rem]',
                  'bg-gradient-to-b from-white via-offwhite to-sand'
                )}
              >
                {can3D ? (
                  <>
                    <GlassesCanvas
                      mode="orbit"
                      resetKey={resetKey}
                      className="absolute inset-0 h-full w-full"
                    />
                    <div className="pointer-events-none absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                      <Badge tone="white">
                        <Icon name="rotate" className="mr-1.5 h-3 w-3" strokeWidth={2.2} />
                        Drag to rotate
                      </Badge>
                    </div>
                    <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
                      <Button
                        variant="secondary"
                        size="sm"
                        icon="rotate"
                        iconPosition="left"
                        onClick={() => setResetKey((k) => k + 1)}
                      >
                        Reset view
                      </Button>
                    </div>
                  </>
                ) : (
                  // The annotated full-product view, distinct from the macro
                  // crop used in the buy box on the same devices.
                  <Visual slot="product-glasses" caption />
                )}
              </div>
            </div>
          </div>
        </Reveal>

        {!can3D && prefersReducedMotion && (
          <Reveal delay={0.08}>
            <p className="mt-4 flex items-start gap-2 text-[0.75rem] leading-relaxed text-ash">
              <Icon name="eye" className="mt-px h-3.5 w-3.5 shrink-0 text-sage-deep" />
              The interactive viewer is turned off because your system is set to reduce motion.
            </p>
          </Reveal>
        )}
      </div>
    </Section>
  )
}
