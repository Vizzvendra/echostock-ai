import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { DEMO_SCRIPT } from '../../data/site.js'
import {
  Button,
  LocationChip,
  Reveal,
  Section,
  SectionHeader,
  cx,
} from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'
import Waveform, { MicPulse } from '../ui/Waveform.jsx'

const STATUS = {
  idle: { label: 'Ready', hint: 'Press play to run the demonstration', wave: 'idle' },
  listening: { label: 'Listening', hint: 'Picking up the worker’s voice', wave: 'listening' },
  speaking: { label: 'Responding', hint: 'EchoStock AI is answering', wave: 'speaking' },
  done: { label: 'Complete', hint: 'Inventory updated in the simulation', wave: 'idle' },
}

function Message({ line, index }) {
  const reduce = useReducedMotion()
  const isEcho = line.from === 'echo'

  return (
    <motion.li
      layout={!reduce}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cx('flex w-full', isEcho ? 'justify-start' : 'justify-end')}
    >
      <div
        className={cx(
          'flex max-w-[92%] gap-2.5 sm:max-w-[85%]',
          isEcho ? 'flex-row' : 'flex-row-reverse'
        )}
      >
        <span
          className={cx(
            'mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full',
            isEcho ? 'bg-forest text-sage' : 'bg-sand text-ash'
          )}
        >
          <Icon name={isEcho ? 'waves' : 'mic'} className="h-4 w-4" strokeWidth={2} />
        </span>

        <div
          className={cx(
            'min-w-0 rounded-2xl px-4 py-3',
            isEcho
              ? 'rounded-tl-md border border-stone/70 bg-white shadow-soft'
              : 'rounded-tr-md bg-sand/80'
          )}
        >
          <span
            className={cx(
              'block text-[0.625rem] font-semibold uppercase tracking-[0.16em]',
              isEcho ? 'text-forest' : 'text-ash'
            )}
          >
            {isEcho ? 'EchoStock AI' : 'Warehouse worker'}
          </span>
          <p
            className={cx(
              'mt-1 text-[0.9375rem] leading-relaxed',
              isEcho ? 'font-medium text-charcoal' : 'text-charcoal/80'
            )}
          >
            {line.text}
          </p>

          {line.location && <LocationChip location={line.location} className="mt-3 w-full" />}

          {line.confirm && (
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-sage/30 px-3 py-1.5 text-[0.75rem] font-semibold text-forest"
            >
              <Icon name="check-circle" className="h-3.5 w-3.5" strokeWidth={2.2} />
              Stock record updated to 300 units
            </motion.span>
          )}
        </div>
      </div>
    </motion.li>
  )
}

export default function AIDemo() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(-1) // -1 = nothing played yet
  const [playing, setPlaying] = useState(false)
  const timers = useRef([])
  const scroller = useRef(null)

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  const play = useCallback(() => {
    clearTimers()
    setStep(-1)
    setPlaying(true)

    let elapsed = 420
    DEMO_SCRIPT.forEach((line, i) => {
      timers.current.push(setTimeout(() => setStep(i), elapsed))
      elapsed += reduce ? 700 : line.dwell
    })
    timers.current.push(setTimeout(() => setPlaying(false), elapsed))
  }, [clearTimers, reduce])

  const reset = useCallback(() => {
    clearTimers()
    setPlaying(false)
    setStep(-1)
  }, [clearTimers])

  // Keep the newest message in view inside the transcript panel.
  useEffect(() => {
    const el = scroller.current
    if (!el || step < 0) return
    el.scrollTo({ top: el.scrollHeight, behavior: reduce ? 'auto' : 'smooth' })
  }, [step, reduce])

  const visible = step >= 0 ? DEMO_SCRIPT.slice(0, step + 1) : []
  const current = step >= 0 ? DEMO_SCRIPT[step] : null
  const finished = !playing && step === DEMO_SCRIPT.length - 1

  const state = !playing && step < 0
    ? 'idle'
    : finished
      ? 'done'
      : current?.from === 'echo'
        ? 'speaking'
        : 'listening'

  const status = STATUS[state]

  return (
    <Section id="demo" tone="offwhite" className="py-20 sm:py-24 lg:py-32">
      <div className="shell container-px">
        <SectionHeader
          eyebrow="Interactive demonstration"
          title="Experience warehouse intelligence in action."
          lead="A simulation of the exchange between a worker and EchoStock AI, played out at the speed it happens on the floor."
        />

        <Reveal y={32} className="mt-12">
          <div className="overflow-hidden rounded-[1.5rem] border border-stone/80 bg-white shadow-card sm:rounded-[2rem]">
            <div className="grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
              {/* ------------------------------------------- device panel */}
              <div className="relative flex flex-col justify-between gap-8 border-b border-stone/70 bg-gradient-to-b from-offwhite to-sand/70 p-6 sm:p-8 lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-forest text-sage">
                      <Icon name="glasses" className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                    <span className="font-display text-[0.8125rem] font-extrabold tracking-[0.12em] text-charcoal">
                      DASH ECHO
                    </span>
                  </span>
                  <span
                    className={cx(
                      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6875rem] font-semibold',
                      state === 'listening'
                        ? 'border-forest/30 bg-forest/10 text-forest'
                        : state === 'speaking'
                          ? 'border-sage-deep/40 bg-sage/25 text-forest'
                          : 'border-stone bg-white text-ash'
                    )}
                  >
                    <span
                      className={cx(
                        'h-1.5 w-1.5 rounded-full',
                        state === 'idle' ? 'bg-stone' : 'bg-forest'
                      )}
                    />
                    {status.label}
                  </span>
                </div>

                {/* mic + waveform */}
                <div className="flex flex-col items-center gap-6 py-4">
                  <div className="relative grid h-20 w-20 place-items-center">
                    <MicPulse active={state === 'listening'} />
                    <motion.span
                      className={cx(
                        'grid h-16 w-16 place-items-center rounded-full border transition-colors duration-500',
                        state === 'listening'
                          ? 'border-forest bg-forest text-ivory'
                          : state === 'speaking'
                            ? 'border-sage-deep bg-sage/40 text-forest'
                            : 'border-stone bg-white text-ash'
                      )}
                      animate={
                        reduce || state === 'idle' || state === 'done'
                          ? { scale: 1 }
                          : { scale: [1, 1.045, 1] }
                      }
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <Icon
                        name={state === 'speaking' ? 'audio' : 'mic'}
                        className="h-6 w-6"
                        strokeWidth={1.8}
                      />
                    </motion.span>
                  </div>

                  <Waveform
                    bars={36}
                    state={status.wave}
                    tone={state === 'speaking' ? 'sage' : 'forest'}
                    height={64}
                    className="max-w-[18rem]"
                  />

                  <p className="min-h-[1.25rem] text-center text-[0.8125rem] text-ash">
                    {status.hint}
                  </p>
                </div>

                {/* controls */}
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <Button
                    variant="primary"
                    size="lg"
                    icon={playing ? undefined : 'play'}
                    iconPosition="left"
                    loading={playing && step < 0}
                    onClick={play}
                    className="w-full sm:flex-1"
                  >
                    {playing ? 'Playing' : step >= 0 ? 'Play again' : 'Play Demo'}
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    icon="rotate"
                    iconPosition="left"
                    onClick={reset}
                    disabled={step < 0 && !playing}
                    className="w-full sm:w-auto"
                  >
                    Reset
                  </Button>
                </div>

                {/* step dots */}
                <div className="flex items-center justify-center gap-1.5">
                  {DEMO_SCRIPT.map((line, i) => (
                    <span
                      key={i}
                      className={cx(
                        'h-1.5 rounded-full transition-all duration-500',
                        i <= step ? 'w-6 bg-forest' : 'w-1.5 bg-stone'
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* --------------------------------------- transcript panel */}
              <div className="flex min-h-[26rem] flex-col">
                <div className="flex items-center justify-between gap-3 border-b border-stone/70 px-5 py-4 sm:px-7">
                  <span className="type-eyebrow text-ash">Live transcript</span>
                  <span className="text-[0.6875rem] text-ash">Simulated · Aisle 3</span>
                </div>

                <div
                  ref={scroller}
                  className="relative min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-7"
                >
                  {step < 0 ? (
                    <div className="flex h-full min-h-[18rem] flex-col items-center justify-center gap-3 text-center">
                      <span className="grid h-12 w-12 place-items-center rounded-full bg-offwhite text-ash">
                        <Icon name="waves" className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <p className="max-w-[28ch] text-[0.875rem] leading-relaxed text-ash">
                        The conversation will appear here, one exchange at a time, exactly as the
                        worker would hear it.
                      </p>
                    </div>
                  ) : (
                    <ul className="flex flex-col gap-4">
                      <AnimatePresence initial={false}>
                        {visible.map((line, i) => (
                          <Message key={i} line={line} index={i} />
                        ))}
                      </AnimatePresence>

                      {playing && current?.from === 'worker' && (
                        <motion.li
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 pl-10 text-[0.75rem] text-ash"
                        >
                          <span className="flex gap-1">
                            {[0, 1, 2].map((d) => (
                              <motion.span
                                key={d}
                                className="h-1.5 w-1.5 rounded-full bg-sage-deep"
                                animate={reduce ? undefined : { opacity: [0.3, 1, 0.3] }}
                                transition={{ duration: 1.1, repeat: Infinity, delay: d * 0.18 }}
                              />
                            ))}
                          </span>
                          EchoStock AI is thinking
                        </motion.li>
                      )}
                    </ul>
                  )}
                </div>

                <div className="border-t border-stone/70 bg-offwhite px-5 py-4 sm:px-7">
                  <p className="flex items-start gap-2 text-[0.75rem] leading-relaxed text-ash">
                    <Icon name="shield" className="mt-px h-4 w-4 shrink-0 text-sage-deep" />
                    This is a front-end simulation built for the prototype. No Dash Echo device,
                    microphone or warehouse database is connected, and no audio is recorded.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
