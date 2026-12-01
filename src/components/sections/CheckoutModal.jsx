import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { PRODUCT, formatPrice } from '../../data/site.js'
import { useCommerce } from '../../context/EnquiryContext.jsx'
import { useBodyScrollLock } from '../../hooks/useEnvironment.js'
import { Button, cx } from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'
import Visual from '../scenes/Visual.jsx'

const MAX_QTY = 25
const EMPTY = { name: '', email: '' }

/**
 * Mock checkout.
 *
 * Deliberately short: a visitor who arrived from the Instagram video and
 * tapped Buy Now should see a cart, a total and one button, not a B2B
 * qualification form. The demo and volume-pricing paths keep those questions.
 *
 * No payment gateway, no card fields, nothing charged. The page says so.
 */
function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Please enter your name.'
  const email = values.email.trim()
  if (!email) errors.email = 'Please enter an email for the order confirmation.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = 'Please enter a valid email address.'
  return errors
}

function makeOrderRef() {
  const n = Math.floor(Math.random() * 46656).toString(36).toUpperCase().padStart(3, '0')
  const t = Date.now().toString(36).slice(-3).toUpperCase()
  return `ECH-${t}${n}`
}

function QuantityStepper({ value, onChange, labelledBy }) {
  const dec = () => onChange(Math.max(1, value - 1))
  const inc = () => onChange(Math.min(MAX_QTY, value + 1))

  return (
    <div
      className="inline-flex items-center rounded-full border border-stone bg-white"
      role="group"
      aria-labelledby={labelledBy}
    >
      <button
        type="button"
        onClick={dec}
        disabled={value <= 1}
        aria-label="Decrease quantity"
        className="grid h-9 w-9 place-items-center rounded-full text-charcoal transition-colors hover:bg-offwhite disabled:opacity-35 disabled:hover:bg-transparent"
      >
        <span aria-hidden="true" className="block h-[1.5px] w-3 rounded-full bg-current" />
      </button>
      <span
        aria-live="polite"
        className="w-9 text-center font-display text-[0.9375rem] font-bold tabular-nums text-charcoal"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={inc}
        disabled={value >= MAX_QTY}
        aria-label="Increase quantity"
        className="grid h-9 w-9 place-items-center rounded-full text-charcoal transition-colors hover:bg-offwhite disabled:opacity-35 disabled:hover:bg-transparent"
      >
        <span aria-hidden="true" className="relative block h-3 w-3">
          <span className="absolute left-0 top-1/2 h-[1.5px] w-3 -translate-y-1/2 rounded-full bg-current" />
          <span className="absolute left-1/2 top-0 h-3 w-[1.5px] -translate-x-1/2 rounded-full bg-current" />
        </span>
      </button>
    </div>
  )
}

const inputClass = (invalid) =>
  cx(
    'w-full rounded-xl border bg-white px-3.5 py-2.5 text-[0.9375rem] text-charcoal',
    'placeholder:text-ash/70 transition-colors duration-200',
    'focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15',
    invalid ? 'border-forest/60 bg-sand/40' : 'border-stone'
  )

export default function CheckoutModal() {
  const { checkoutOpen, checkoutQuantity, closeCheckout } = useCommerce()
  const reduce = useReducedMotion()
  const uid = useId()

  const [qty, setQty] = useState(1)
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | placing | done
  const [orderRef, setOrderRef] = useState(null)
  const panelRef = useRef(null)
  const firstFieldRef = useRef(null)

  useBodyScrollLock(checkoutOpen)

  useEffect(() => {
    if (checkoutOpen) setQty(checkoutQuantity)
  }, [checkoutOpen, checkoutQuantity])

  // Reset once the panel has finished closing.
  useEffect(() => {
    if (checkoutOpen) return
    const timer = setTimeout(() => {
      setValues(EMPTY)
      setErrors({})
      setStatus('idle')
      setOrderRef(null)
    }, 320)
    return () => clearTimeout(timer)
  }, [checkoutOpen])

  // Escape to close, plus a focus trap across the panel.
  useEffect(() => {
    if (!checkoutOpen) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeCheckout()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    const timer = setTimeout(() => firstFieldRef.current?.focus(), 240)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      clearTimeout(timer)
    }
  }, [checkoutOpen, closeCheckout])

  const setField = (key) => (event) => {
    const { value } = event.target
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const unitPrice = formatPrice()
  // Guarded: with no published price `amount` is null, and `null * qty` is 0,
  // which would format as a very convincing zero.
  const lineTotal =
    typeof PRODUCT.price.amount === 'number'
      ? formatPrice(PRODUCT.price, { amount: PRODUCT.price.amount * qty })
      : null

  const onSubmit = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      const firstKey = ['name', 'email'].find((k) => found[k])
      document.getElementById(`${uid}-${firstKey}`)?.focus()
      return
    }

    setStatus('placing')
    await new Promise((resolve) => setTimeout(resolve, 1100))
    setOrderRef(makeOrderRef())
    setStatus('done')
  }

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center">
          <motion.div
            className="absolute inset-0 bg-charcoal/40 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeCheckout}
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${uid}-title`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.985 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.99 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className={cx(
              'relative z-10 flex max-h-[94dvh] w-full flex-col overflow-hidden bg-ivory',
              'rounded-t-[1.75rem] sm:max-w-[32rem] sm:rounded-[1.75rem]',
              'shadow-[0_-10px_60px_-20px_rgba(41,45,42,0.35)] sm:shadow-lift'
            )}
          >
            {/* header */}
            <div className="relative shrink-0 border-b border-stone/70 bg-white px-6 pb-5 pt-6 sm:px-8">
              <button
                type="button"
                onClick={closeCheckout}
                aria-label="Close checkout"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-stone text-ash transition-colors hover:bg-offwhite hover:text-charcoal sm:right-5 sm:top-5"
              >
                <Icon name="x" className="h-4 w-4" strokeWidth={2} />
              </button>
              <span className="type-eyebrow text-forest">
                {status === 'done' ? 'Order placed' : 'Checkout'}
              </span>
              <h2
                id={`${uid}-title`}
                className="type-h3 mt-2 max-w-[20ch] pr-10 font-semibold text-charcoal"
              >
                {status === 'done' ? 'Thanks, that is in' : 'Your order'}
              </h2>
            </div>

            {/* body */}
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              {status === 'done' ? (
                <div className="flex flex-col items-start">
                  <motion.span
                    initial={reduce ? false : { scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="grid h-14 w-14 place-items-center rounded-full bg-sage/35 text-forest"
                  >
                    <Icon name="check" className="h-7 w-7" strokeWidth={2.4} />
                  </motion.span>

                  <p className="mt-5 text-[0.9375rem] leading-relaxed text-charcoal">
                    {values.name.trim().split(' ')[0]}, your order for{' '}
                    <strong className="font-semibold">
                      {qty} {qty === 1 ? 'pair' : 'pairs'}
                    </strong>{' '}
                    of {PRODUCT.shortName} is recorded. A confirmation is on its way to{' '}
                    <strong className="font-semibold">{values.email.trim()}</strong>.
                  </p>

                  <div className="mt-5 flex w-full items-center justify-between rounded-2xl border border-stone bg-white px-4 py-3.5">
                    <span className="type-eyebrow text-ash">Order reference</span>
                    <span className="font-display text-[1.0625rem] font-bold tracking-wide text-forest">
                      {orderRef}
                    </span>
                  </div>

                  <div className="mt-4 w-full rounded-2xl border border-stone bg-white p-4">
                    <p className="type-eyebrow text-ash">Prototype notice</p>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-ash">
                      This is a demonstration checkout built for a hiring assignment. No payment
                      was taken, no card details were requested and no order has been sent to a
                      live fulfilment system. In production this step hands off to the payment
                      provider before the confirmation screen.
                    </p>
                  </div>

                  <Button variant="primary" onClick={closeCheckout} className="mt-6 w-full sm:w-auto">
                    Done
                  </Button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
                  {/* line item */}
                  <div className="flex gap-4">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-stone bg-offwhite sm:h-24 sm:w-24">
                      <Visual slot="product-glasses" caption={false} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-[0.9375rem] font-bold leading-snug text-charcoal">
                        {PRODUCT.name}
                      </h3>
                      <p className="mt-1 text-[0.75rem] text-ash">SKU {PRODUCT.sku}</p>
                      <p className="mt-1.5 text-[0.8125rem] font-medium text-forest">
                        {unitPrice ? `${unitPrice} ${PRODUCT.price.unit}` : 'Price on request'}
                      </p>
                    </div>
                  </div>

                  {/* quantity */}
                  <div className="flex items-center justify-between gap-4">
                    <span id={`${uid}-qty`} className="text-[0.875rem] font-medium text-charcoal">
                      Quantity
                    </span>
                    <QuantityStepper value={qty} onChange={setQty} labelledBy={`${uid}-qty`} />
                  </div>

                  {/* summary */}
                  <div className="flex flex-col gap-2.5 rounded-2xl bg-white p-4 sm:p-5">
                    <div className="flex items-baseline justify-between text-[0.875rem]">
                      <span className="text-ash">
                        {PRODUCT.shortName} × {qty}
                      </span>
                      <span className="font-medium text-charcoal">
                        {lineTotal ?? 'On request'}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between text-[0.875rem]">
                      <span className="text-ash">Delivery</span>
                      <span className="font-medium text-charcoal">Confirmed with your order</span>
                    </div>
                    <div className="mt-1 flex items-baseline justify-between border-t border-stone/70 pt-3">
                      <span className="font-display text-[0.9375rem] font-bold text-charcoal">
                        Total
                      </span>
                      <span className="font-display text-[1.25rem] font-extrabold text-forest">
                        {lineTotal ?? 'On request'}
                      </span>
                    </div>
                    {!lineTotal && (
                      <p className="text-[0.75rem] leading-relaxed text-ash">
                        No price is published for this configuration yet, so the team confirms
                        your total before anything is charged.
                      </p>
                    )}
                  </div>

                  {/* the only two things we ask for */}
                  <div className="flex flex-col gap-4">
                    <div>
                      <label
                        htmlFor={`${uid}-name`}
                        className="text-[0.8125rem] font-medium text-charcoal"
                      >
                        Full name
                      </label>
                      <input
                        ref={firstFieldRef}
                        id={`${uid}-name`}
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Asha Menon"
                        value={values.name}
                        onChange={setField('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? `${uid}-name-error` : undefined}
                        className={cx('mt-1.5', inputClass(Boolean(errors.name)))}
                      />
                      {errors.name && (
                        <p
                          id={`${uid}-name-error`}
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] font-medium text-forest"
                        >
                          <Icon name="x" className="h-3.5 w-3.5" strokeWidth={2.4} />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${uid}-email`}
                        className="text-[0.8125rem] font-medium text-charcoal"
                      >
                        Email
                      </label>
                      <input
                        id={`${uid}-email`}
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={values.email}
                        onChange={setField('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? `${uid}-email-error` : undefined}
                        className={cx('mt-1.5', inputClass(Boolean(errors.email)))}
                      />
                      {errors.email && (
                        <p
                          id={`${uid}-email-error`}
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] font-medium text-forest"
                        >
                          <Icon name="x" className="h-3.5 w-3.5" strokeWidth={2.4} />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon="arrow-right"
                    loading={status === 'placing'}
                    disabled={status === 'placing'}
                    className="w-full"
                  >
                    {status === 'placing' ? 'Placing order' : 'Place Order'}
                  </Button>

                  <p className="flex items-start gap-2 text-[0.75rem] leading-relaxed text-ash">
                    <Icon name="shield" className="mt-px h-4 w-4 shrink-0 text-sage-deep" />
                    Prototype checkout for a hiring assignment. No payment is taken and no card
                    details are collected at any point.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
