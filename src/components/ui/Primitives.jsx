import { forwardRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Icon from './Icon.jsx'

export function cx(...parts) {
  return parts.filter(Boolean).join(' ')
}

/* ------------------------------------------------------------------ Button */

const VARIANTS = {
  primary:
    'bg-forest text-ivory shadow-soft hover:bg-forest-soft active:bg-forest border border-forest',
  secondary:
    'bg-white text-charcoal hairline hover:border-sage hover:bg-offwhite active:bg-sand',
  sage: 'bg-sage text-charcoal border border-sage-deep/40 hover:bg-sage-deep hover:text-ivory',
  ghost: 'bg-transparent text-forest hover:bg-sand/70 border border-transparent',
  dark: 'bg-charcoal text-ivory border border-charcoal hover:bg-charcoal/90',
  light:
    'bg-ivory/12 text-ivory border border-ivory/25 hover:bg-ivory/20 backdrop-blur-sm',
}

const SIZES = {
  sm: 'h-9 px-4 text-[0.8125rem] gap-1.5 rounded-full',
  md: 'h-11 px-5 text-sm gap-2 rounded-full',
  lg: 'h-[3.25rem] px-7 text-[0.9375rem] gap-2.5 rounded-full',
}

export const Button = forwardRef(function Button(
  {
    as = 'button',
    variant = 'primary',
    size = 'md',
    icon,
    iconPosition = 'right',
    loading = false,
    className,
    children,
    ...rest
  },
  ref
) {
  const Tag = motion[as] ?? motion.button
  const reduce = useReducedMotion()

  return (
    <Tag
      ref={ref}
      whileHover={reduce ? undefined : { scale: 1.025 }}
      whileTap={reduce ? undefined : { scale: 0.975 }}
      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
      className={cx(
        'group relative inline-flex select-none items-center justify-center font-medium',
        'transition-colors duration-200 will-change-transform',
        'disabled:cursor-not-allowed disabled:opacity-60',
        SIZES[size],
        VARIANTS[variant],
        className
      )}
      {...rest}
    >
      {loading ? (
        <Icon name="loader" className="h-4 w-4 animate-spin" />
      ) : (
        icon && iconPosition === 'left' && <Icon name={icon} className="h-4 w-4" />
      )}
      <span className="whitespace-nowrap">{children}</span>
      {!loading && icon && iconPosition === 'right' && (
        <Icon
          name={icon}
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
        />
      )}
    </Tag>
  )
})

/* ------------------------------------------------------------------ Reveal */

/** Scroll-triggered fade-up. Collapses to a no-op under reduced motion. */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  as = 'div',
  amount = 0.25,
  once = true,
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as] ?? motion.div

  if (reduce) {
    const Plain = as
    return <Plain className={className}>{children}</Plain>
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

/** Container that staggers its direct Reveal-like children. */
export function Stagger({ children, className, step = 0.08, amount = 0.2 }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount }}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: step } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ children, className, y = 22 }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        shown: { opacity: 1, y: 0, transition: { duration: 0.66, ease: [0.22, 1, 0.36, 1] } },
      }}
    >
      {children}
    </motion.div>
  )
}

/* ----------------------------------------------------------------- Section */

export function Section({ id, className, children, tone = 'ivory', ...rest }) {
  const tones = {
    ivory: 'bg-ivory',
    white: 'bg-white',
    offwhite: 'bg-offwhite',
    sand: 'bg-sand',
    forest: 'bg-forest text-ivory',
    charcoal: 'bg-charcoal text-ivory',
  }

  return (
    <section
      id={id}
      className={cx('relative scroll-mt-24', tones[tone], className)}
      {...rest}
    >
      {children}
    </section>
  )
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = 'left',
  tone = 'light',
  className,
  children,
}) {
  const isDark = tone === 'dark'
  return (
    <div
      className={cx(
        'flex flex-col',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={cx(
              'type-eyebrow inline-flex items-center gap-2',
              isDark ? 'text-sage' : 'text-forest'
            )}
          >
            <span
              className={cx('h-1 w-1 rounded-full', isDark ? 'bg-sage' : 'bg-sage-deep')}
              aria-hidden="true"
            />
            {eyebrow}
          </span>
        </Reveal>
      )}
      {title && (
        <Reveal delay={0.06}>
          <h2
            className={cx(
              'type-h2 mt-4 max-w-[22ch] font-semibold',
              align === 'center' && 'mx-auto max-w-[26ch]',
              isDark ? 'text-ivory' : 'text-charcoal'
            )}
          >
            {title}
          </h2>
        </Reveal>
      )}
      {lead && (
        <Reveal delay={0.12}>
          <p
            className={cx(
              'type-lead mt-5 max-w-[56ch]',
              isDark ? 'text-ivory/70' : 'text-ash',
              align === 'center' && 'mx-auto'
            )}
          >
            {lead}
          </p>
        </Reveal>
      )}
      {children}
    </div>
  )
}

/* ------------------------------------------------------------------- Badge */

export function Badge({ children, tone = 'sage', className }) {
  const tones = {
    sage: 'bg-sage/25 text-forest border-sage-deep/30',
    forest: 'bg-forest text-ivory border-forest',
    sand: 'bg-sand text-charcoal border-stone',
    white: 'bg-white/90 text-charcoal border-stone/70 backdrop-blur',
    outline: 'bg-transparent text-ash border-stone',
  }
  return (
    <span
      className={cx(
        'type-eyebrow inline-flex items-center rounded-full border px-3 py-1.5',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  )
}

/* ---------------------------------------------------- Location result chip */

/**
 * The product's single most important output, given a consistent visual
 * identity everywhere it appears.
 */
export function LocationChip({ location, tone = 'light', className, animate = true }) {
  const reduce = useReducedMotion()
  const isDark = tone === 'dark'
  const cells = [
    { k: 'Row', v: location.row },
    { k: 'Column', v: location.column },
    { k: 'Rack', v: location.rack },
  ]

  const Wrapper = animate && !reduce ? motion.div : 'div'
  const anim =
    animate && !reduce
      ? {
          initial: { opacity: 0, y: 10, scale: 0.97 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 },
        }
      : {}

  return (
    <Wrapper
      {...anim}
      className={cx(
        'inline-flex flex-wrap items-stretch gap-px overflow-hidden rounded-2xl border',
        isDark ? 'border-ivory/20 bg-ivory/10' : 'border-sage-deep/30 bg-sage/20',
        className
      )}
    >
      {cells.map((cell) => (
        <div
          key={cell.k}
          className={cx(
            'flex min-w-[4.5rem] flex-1 flex-col items-center px-3.5 py-2.5',
            isDark ? 'bg-forest/60' : 'bg-white/80'
          )}
        >
          <span
            className={cx(
              'text-[0.5625rem] font-semibold uppercase tracking-[0.16em]',
              isDark ? 'text-sage' : 'text-ash'
            )}
          >
            {cell.k}
          </span>
          <span
            className={cx(
              'font-display text-xl font-bold leading-tight',
              isDark ? 'text-ivory' : 'text-forest'
            )}
          >
            {cell.v}
          </span>
        </div>
      ))}
      {location.stock && (
        <div
          className={cx(
            'flex min-w-[6.5rem] flex-1 flex-col items-center justify-center whitespace-nowrap px-3.5 py-2.5',
            isDark ? 'bg-sage/25' : 'bg-forest'
          )}
        >
          <span
            className={cx(
              'text-[0.5625rem] font-semibold uppercase tracking-[0.16em]',
              isDark ? 'text-sage' : 'text-sage'
            )}
          >
            In stock
          </span>
          <span className="font-display text-xl font-bold leading-tight text-ivory">
            {location.stock}
          </span>
        </div>
      )}
    </Wrapper>
  )
}

/* -------------------------------------------------------------- Tilt card */

/**
 * Subtle pointer-driven 3D tilt. Deliberately shallow so that product copy
 * and CTAs stay perfectly readable while the card moves.
 */
export function TiltCard({ children, className, strength = 7, glare = true }) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <div className={cx('relative', className)}>{children}</div>
  }

  const onPointerMove = (event) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    card.style.setProperty('--rx', `${(0.5 - py) * strength}deg`)
    card.style.setProperty('--ry', `${(px - 0.5) * strength}deg`)
    card.style.setProperty('--mx', `${px * 100}%`)
    card.style.setProperty('--my', `${py * 100}%`)
  }

  const reset = (event) => {
    const card = event.currentTarget
    card.style.setProperty('--rx', '0deg')
    card.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ perspective: '1200px' }}
      className={cx('group/tilt relative', className)}
    >
      <div
        className="relative h-full transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform:
            'rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateZ(0)',
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/tilt:opacity-100"
            style={{
              background:
                'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.5), transparent 62%)',
              mixBlendMode: 'soft-light',
            }}
          />
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- Rule / misc */

export function Rule({ tone = 'light', className }) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        'h-px w-full',
        tone === 'dark' ? 'bg-ivory/15' : 'bg-stone/70',
        className
      )}
    />
  )
}

export function Eyebrow({ children, tone = 'light', className }) {
  return (
    <span
      className={cx(
        'type-eyebrow',
        tone === 'dark' ? 'text-sage' : 'text-forest',
        className
      )}
    >
      {children}
    </span>
  )
}
