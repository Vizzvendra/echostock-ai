import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Visual from '../scenes/Visual.jsx'
import GlassesCanvas from '../three/LazyGlassesCanvas.jsx'
import { Badge, cx } from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'

/**
 * The six hero slides. Slide 1 is the live 3D presentation of the hardware,
 * so the glasses are the centrepiece of the hero rather than a separate
 * widget bolted on beside it.
 */
export const SLIDES = [
  {
    id: 'glasses',
    kind: '3d',
    slot: 'hero-glasses',
    eyebrow: 'The hardware',
    title: 'Dash Echo Smart Glasses',
    caption: 'Voice in, snapshot in, answer out loud.',
  },
  {
    id: 'worn',
    kind: 'scene',
    slot: 'hero-worker',
    eyebrow: 'On the floor',
    title: 'Worn through the whole shift',
    caption: 'A warehouse manager working with both hands free.',
  },
  {
    id: 'identify',
    kind: 'scene',
    slot: 'hero-barcode',
    eyebrow: 'Identification',
    title: 'One snapshot, one product record',
    caption: 'A still image of the barcode or QR code is enough.',
  },
  {
    id: 'update',
    kind: 'scene',
    slot: 'hero-voice-update',
    eyebrow: 'Inventory updates',
    title: 'Stock updated by voice',
    caption: 'Read back, confirmed, then written to your system.',
  },
  {
    id: 'location',
    kind: 'scene',
    slot: 'hero-rack',
    eyebrow: 'Location guidance',
    title: 'Row 3, Column B, Rack B4',
    caption: 'The exact stored position, spoken out loud.',
  },
  {
    id: 'fmcg',
    kind: 'scene',
    slot: 'hero-fmcg',
    eyebrow: 'Food and FMCG',
    title: 'Batch and expiry on every pallet',
    caption: 'Built for grocery, food and FMCG distribution.',
  },
]

// Dwell per slide. Short enough that all six read as one quick sequence on
// the first screen, long enough to take each one in.
const AUTOPLAY_MS = 3600
const AUTOPLAY_MS_3D = 5200
const TRANSITION_S = 0.5

export default function ProductCarousel({
  pointer,
  scroll,
  can3D = false,
  className,
  onSlideChange,
}) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const liveRegion = useRef(null)

  const slide = SLIDES[index]

  const goTo = useCallback(
    (next, dir) => {
      setDirection(dir ?? (next > index ? 1 : -1))
      setIndex(((next % SLIDES.length) + SLIDES.length) % SLIDES.length)
    },
    [index]
  )

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index])

  useEffect(() => {
    onSlideChange?.(SLIDES[index], index)
  }, [index, onSlideChange])

  // Autoplay, with a longer dwell on the 3D slide and a pause on interaction.
  useEffect(() => {
    if (paused || reduce) return
    const delay = SLIDES[index].kind === '3d' ? AUTOPLAY_MS_3D : AUTOPLAY_MS
    const timer = setTimeout(() => goTo(index + 1, 1), delay)
    return () => clearTimeout(timer)
  }, [index, paused, reduce, goTo])

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      next()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      prev()
    }
  }

  const variants = {
    enter: (dir) => (reduce ? { opacity: 0 } : { opacity: 0, x: dir * 48, scale: 1.03 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (dir) => (reduce ? { opacity: 0 } : { opacity: 0, x: dir * -32, scale: 0.995 }),
  }

  return (
    <div
      className={cx('relative', className)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={onKeyDown}
      role="region"
      aria-roledescription="carousel"
      aria-label="EchoStock AI product showcase"
      tabIndex={-1}
    >
      {/* Fixed aspect-ratio stage: nothing on the page can shift as slides change. */}
      <div
        className={cx(
          'relative isolate aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]',
          'hairline bg-offwhite shadow-card'
        )}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={slide.id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: TRANSITION_S, ease: [0.22, 1, 0.36, 1] }}
            drag={reduce ? false : 'x'}
            dragElastic={0.14}
            dragMomentum={false}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -56 || info.velocity.x < -420) next()
              else if (info.offset.x > 56 || info.velocity.x > 420) prev()
            }}
            className="absolute inset-0 touch-pan-y"
          >
            {slide.kind === '3d' && can3D ? (
              <div className="relative h-full w-full bg-gradient-to-b from-white via-offwhite to-sand">
                <GlassesCanvas
                  pointer={pointer}
                  scroll={scroll}
                  className="h-full w-full"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-sand/60 to-transparent" />
              </div>
            ) : (
              <motion.div
                className="h-full w-full"
                initial={reduce ? false : { scale: 1.06 }}
                animate={{ scale: 1 }}
                transition={{ duration: 5, ease: 'linear' }}
              >
                <Visual slot={slide.slot} caption={slide.kind === '3d'} />
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* slide caption */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${slide.id}-caption`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.36, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex max-w-full flex-col items-start gap-1.5 rounded-2xl border border-stone/70 bg-white/88 px-4 py-3 backdrop-blur-md sm:px-5 sm:py-3.5"
            >
              <span className="type-eyebrow text-forest">{slide.eyebrow}</span>
              <span className="font-display text-[0.9375rem] font-bold leading-snug text-charcoal sm:text-[1.0625rem]">
                {slide.title}
              </span>
              <span className="hidden text-[0.8125rem] leading-snug text-ash sm:block">
                {slide.caption}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3D affordance badge */}
        {slide.kind === '3d' && can3D && (
          <div className="pointer-events-none absolute right-4 top-4 z-10 sm:right-5 sm:top-5">
            <Badge tone="white">
              <Icon name="rotate" className="mr-1.5 h-3 w-3" strokeWidth={2.2} />
              Live 3D · move your pointer
            </Badge>
          </div>
        )}

        {/* arrows */}
        <div className="absolute inset-y-0 left-0 z-20 hidden items-center pl-3 sm:flex">
          <CarouselArrow dir="prev" onClick={prev} />
        </div>
        <div className="absolute inset-y-0 right-0 z-20 hidden items-center pr-3 sm:flex">
          <CarouselArrow dir="next" onClick={next} />
        </div>
      </div>

      {/* controls below the stage */}
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" role="tablist" aria-label="Choose a slide">
          {SLIDES.map((s, i) => {
            const isActive = i === index
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`${i + 1}. ${s.title}`}
                onClick={() => goTo(i)}
                className="group relative h-8 py-3"
              >
                <span
                  className={cx(
                    'block h-[3px] rounded-full transition-all duration-500',
                    isActive ? 'w-8 bg-forest' : 'w-3 bg-stone group-hover:bg-sage-deep'
                  )}
                >
                  {isActive && !reduce && !paused && (
                    <motion.span
                      key={`${s.id}-fill`}
                      className="block h-full rounded-full bg-sage"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{
                        duration: (s.kind === '3d' ? AUTOPLAY_MS_3D : AUTOPLAY_MS) / 1000,
                        ease: 'linear',
                      }}
                    />
                  )}
                </span>
              </button>
            )
          })}
        </div>

        <div className="flex items-center gap-3">
          <span className="font-display text-[0.8125rem] font-semibold tabular-nums text-ash">
            <span className="text-charcoal">{String(index + 1).padStart(2, '0')}</span>
            <span className="mx-1 text-stone">/</span>
            {String(SLIDES.length).padStart(2, '0')}
          </span>
          <div className="flex gap-1.5 sm:hidden">
            <CarouselArrow dir="prev" onClick={prev} size="sm" />
            <CarouselArrow dir="next" onClick={next} size="sm" />
          </div>
        </div>
      </div>

      <span ref={liveRegion} aria-live="polite" className="sr-only">
        {`Slide ${index + 1} of ${SLIDES.length}: ${slide.title}`}
      </span>
    </div>
  )
}

function CarouselArrow({ dir, onClick, size = 'md' }) {
  const reduce = useReducedMotion()
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={dir === 'next' ? 'Next slide' : 'Previous slide'}
      whileHover={reduce ? undefined : { scale: 1.08 }}
      whileTap={reduce ? undefined : { scale: 0.94 }}
      className={cx(
        'grid place-items-center rounded-full border border-stone/80 bg-white/90 text-charcoal shadow-soft backdrop-blur-md transition-colors hover:border-sage-deep hover:bg-white',
        size === 'sm' ? 'h-9 w-9' : 'h-11 w-11'
      )}
    >
      <Icon
        name={dir === 'next' ? 'arrow-right' : 'arrow-left'}
        className={size === 'sm' ? 'h-4 w-4' : 'h-[1.1rem] w-[1.1rem]'}
        strokeWidth={1.9}
      />
    </motion.button>
  )
}
