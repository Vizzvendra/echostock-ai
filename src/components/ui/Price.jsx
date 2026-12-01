import { PRODUCT, formatPrice } from '../../data/site.js'
import { cx } from './Primitives.jsx'

const SIZES = {
  sm: 'text-[1.0625rem]',
  md: 'text-[1.5rem]',
  lg: 'text-[clamp(1.75rem,1.4rem+1.4vw,2.25rem)]',
}

/**
 * The price, rendered from the single definition in `src/data/site.js`.
 *
 * While no price is published there it falls back to "Price on request"
 * rather than a placeholder number — nothing here invents a figure. Set
 * `PRODUCT.price.amount` once and every price on the page fills in.
 */
export default function Price({
  size = 'md',
  tone = 'light',
  showUnit = true,
  showNote = false,
  className,
}) {
  const dark = tone === 'dark'
  const value = formatPrice()

  return (
    <div className={cx('flex flex-col gap-1', className)}>
      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
        <span
          className={cx(
            'font-display font-extrabold leading-none tracking-tight',
            SIZES[size],
            dark ? 'text-ivory' : 'text-charcoal'
          )}
        >
          {value ?? 'Price on request'}
        </span>
        {showUnit && (
          <span className={cx('text-[0.8125rem]', dark ? 'text-ivory/60' : 'text-ash')}>
            {value ? PRODUCT.price.unit : 'quoted with your order'}
          </span>
        )}
      </div>
      {showNote && PRODUCT.price.note && (
        <span className={cx('text-[0.75rem]', dark ? 'text-ivory/50' : 'text-ash')}>
          {PRODUCT.price.note}
        </span>
      )}
    </div>
  )
}
