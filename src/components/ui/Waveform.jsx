import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cx } from './Primitives.jsx'

/**
 * Animated audio waveform.
 *
 * `state` drives the character of the motion:
 *   idle      — a flat, breathing baseline
 *   listening — tall, lively bars centred on the middle of the array
 *   speaking  — a calmer, more even envelope
 *
 * Under reduced motion the bars render as a static, still-attractive envelope.
 */
export default function Waveform({
  bars = 40,
  state = 'idle',
  tone = 'forest',
  className,
  height = 72,
}) {
  const reduce = useReducedMotion()

  const seeds = useMemo(
    () =>
      Array.from({ length: bars }, (_, i) => {
        const centre = (bars - 1) / 2
        // Bell-shaped envelope so the middle of the waveform is tallest.
        const falloff = 1 - Math.abs(i - centre) / (centre + 1)
        const jitter = 0.55 + ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) / 2 * 0.45
        return {
          envelope: Math.max(0.16, falloff ** 0.7),
          jitter,
          phase: (i % 7) * 0.09 + (i % 3) * 0.05,
        }
      }),
    [bars]
  )

  const colour = {
    forest: 'bg-forest',
    sage: 'bg-sage-deep',
    ivory: 'bg-ivory',
  }[tone]

  const config = {
    idle: { min: 0.08, max: 0.2, duration: 2.4 },
    listening: { min: 0.14, max: 1, duration: 0.62 },
    speaking: { min: 0.2, max: 0.72, duration: 0.9 },
  }[state]

  return (
    <div
      aria-hidden="true"
      className={cx('flex w-full items-center justify-center gap-[3px]', className)}
      style={{ height }}
    >
      {seeds.map((seed, i) => {
        const peak = Math.max(0.06, config.max * seed.envelope * seed.jitter)
        const base = Math.max(0.05, config.min * seed.envelope)

        if (reduce) {
          return (
            <span
              key={i}
              className={cx('w-[3px] flex-none rounded-full opacity-70', colour)}
              style={{ height: `${Math.max(6, peak * height * 0.7)}px` }}
            />
          )
        }

        return (
          <motion.span
            key={i}
            className={cx('w-[3px] flex-none rounded-full', colour)}
            style={{ originY: 0.5 }}
            animate={{
              height: [
                `${base * height}px`,
                `${peak * height}px`,
                `${base * height}px`,
              ],
              opacity: state === 'idle' ? [0.35, 0.5, 0.35] : [0.6, 1, 0.6],
            }}
            transition={{
              duration: config.duration,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'easeInOut',
              delay: seed.phase,
            }}
          />
        )
      })}
    </div>
  )
}

/** Concentric pulse rings behind a microphone button. */
export function MicPulse({ active = false, tone = 'sage', className }) {
  const reduce = useReducedMotion()
  const ring = tone === 'sage' ? 'border-sage-deep/40' : 'border-ivory/35'

  if (reduce || !active) return null

  return (
    <div aria-hidden="true" className={cx('pointer-events-none absolute inset-0', className)}>
      {[0, 0.55, 1.1].map((delay) => (
        <motion.span
          key={delay}
          className={cx('absolute inset-0 rounded-full border', ring)}
          initial={{ scale: 1, opacity: 0.55 }}
          animate={{ scale: 1.85, opacity: 0 }}
          transition={{ duration: 1.9, repeat: Infinity, delay, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
