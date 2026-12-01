import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { EMPLOYEE_BANDS } from '../../data/site.js'
import { INTENTS, useCommerce } from '../../context/EnquiryContext.jsx'
import { useBodyScrollLock } from '../../hooks/useEnvironment.js'
import { Button, cx } from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'

const EMPTY = { name: '', email: '', company: '', employees: '', notes: '' }

function validate(values) {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Please enter your name.'
  else if (values.name.trim().length < 2) errors.name = 'That name looks too short.'

  const email = values.email.trim()
  if (!email) errors.email = 'Please enter your business email.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    errors.email = 'Please enter a valid email address, for example name@company.com.'
  else if (/@(gmail|yahoo|hotmail|outlook|icloud|proton(mail)?)\./i.test(email))
    errors.email = 'Please use your business email so we can reach the right team.'

  if (!values.company.trim()) errors.company = 'Please enter your company name.'
  if (!values.employees) errors.employees = 'Please choose the size of your warehouse team.'

  return errors
}

function Field({ label, htmlFor, error, hint, children }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="text-[0.8125rem] font-medium text-charcoal">
          {label}
        </label>
        {hint && <span className="text-[0.6875rem] text-ash">{hint}</span>}
      </div>
      <div className="mt-1.5">{children}</div>
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${htmlFor}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden text-[0.75rem] font-medium text-forest"
          >
            <span className="mt-1.5 flex items-center gap-1.5">
              <Icon name="x" className="h-3.5 w-3.5" strokeWidth={2.4} />
              {error}
            </span>
          </motion.p>
        )}
      </AnimatePresence>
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

export default function EnquiryModal() {
  const { isOpen, intent, close } = useCommerce()
  const copy = INTENTS[intent] ?? INTENTS.demo
  const reduce = useReducedMotion()
  const uid = useId()

  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | done
  const panelRef = useRef(null)
  const firstFieldRef = useRef(null)

  useBodyScrollLock(isOpen)

  // Reset for the next visit once the modal has closed.
  useEffect(() => {
    if (isOpen) return
    const timer = setTimeout(() => {
      setValues(EMPTY)
      setErrors({})
      setStatus('idle')
    }, 320)
    return () => clearTimeout(timer)
  }, [isOpen])

  // Escape to close, and a simple focus trap across the panel.
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        close()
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
  }, [isOpen, close])

  const setField = (key) => (event) => {
    const { value } = event.target
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)

    if (Object.keys(found).length) {
      const firstKey = ['name', 'email', 'company', 'employees'].find((k) => found[k])
      document.getElementById(`${uid}-${firstKey}`)?.focus()
      return
    }

    setStatus('submitting')

    const endpoint = import.meta.env.VITE_API_BASE_URL
    try {
      if (endpoint) {
        // Future Render-hosted Express API. Absent in the prototype, which is
        // why the local simulation below is the default path.
        await fetch(`${endpoint.replace(/\/$/, '')}/api/enquiries`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...values, intent }),
        })
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1100))
      }
    } catch {
      // A prototype must never dead-end on a network error: the enquiry is
      // acknowledged locally and the copy is explicit that nothing was sent.
    }

    setStatus('done')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center">
          <motion.div
            className="absolute inset-0 bg-charcoal/40 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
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
              'rounded-t-[1.75rem] sm:max-w-[34rem] sm:rounded-[1.75rem]',
              'shadow-[0_-10px_60px_-20px_rgba(41,45,42,0.35)] sm:shadow-lift'
            )}
          >
            {/* header */}
            <div className="relative shrink-0 border-b border-stone/70 bg-white px-6 pb-5 pt-6 sm:px-8">
              <button
                type="button"
                onClick={close}
                aria-label="Close enquiry form"
                className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-stone text-ash transition-colors hover:bg-offwhite hover:text-charcoal sm:right-5 sm:top-5"
              >
                <Icon name="x" className="h-4 w-4" strokeWidth={2} />
              </button>
              <span className="type-eyebrow text-forest">{copy.eyebrow}</span>
              <h2
                id={`${uid}-title`}
                className="type-h3 mt-2 max-w-[22ch] pr-10 font-semibold text-charcoal"
              >
                {status === 'done' ? 'Enquiry received' : copy.title}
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
                    Thanks, {values.name.trim().split(' ')[0]}. Your enquiry for{' '}
                    <strong className="font-semibold">{values.company.trim()}</strong> has been
                    logged against the {values.employees.toLowerCase()} band.
                  </p>
                  <div className="mt-5 w-full rounded-2xl border border-stone bg-white p-4">
                    <p className="type-eyebrow text-ash">Prototype notice</p>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-ash">
                      This is a demonstration enquiry flow built for a hiring assignment. No
                      payment was taken, no card details were requested and nothing was sent to a
                      live sales system. In production this form posts to the enquiry API and a
                      member of the team replies with pricing and availability.
                    </p>
                  </div>
                  <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row">
                    <Button variant="primary" onClick={close} className="w-full sm:w-auto">
                      Done
                    </Button>
                    <Button
                      variant="secondary"
                      icon="rotate"
                      iconPosition="left"
                      onClick={() => {
                        setValues(EMPTY)
                        setErrors({})
                        setStatus('idle')
                      }}
                      className="w-full sm:w-auto"
                    >
                      Submit another
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                  <p className="text-[0.875rem] leading-relaxed text-ash">{copy.lead}</p>

                  <Field label="Name" htmlFor={`${uid}-name`} error={errors.name}>
                    <input
                      ref={firstFieldRef}
                      id={`${uid}-name`}
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Priya Raman"
                      value={values.name}
                      onChange={setField('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? `${uid}-name-error` : undefined}
                      className={inputClass(Boolean(errors.name))}
                    />
                  </Field>

                  <Field
                    label="Business email"
                    htmlFor={`${uid}-email`}
                    error={errors.email}
                    hint="Company domain"
                  >
                    <input
                      id={`${uid}-email`}
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="priya@yourwarehouse.com"
                      value={values.email}
                      onChange={setField('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? `${uid}-email-error` : undefined}
                      className={inputClass(Boolean(errors.email))}
                    />
                  </Field>

                  <Field label="Company name" htmlFor={`${uid}-company`} error={errors.company}>
                    <input
                      id={`${uid}-company`}
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Northfield Food Distribution"
                      value={values.company}
                      onChange={setField('company')}
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? `${uid}-company-error` : undefined}
                      className={inputClass(Boolean(errors.company))}
                    />
                  </Field>

                  <Field
                    label="Number of warehouse employees"
                    htmlFor={`${uid}-employees`}
                    error={errors.employees}
                  >
                    <select
                      id={`${uid}-employees`}
                      name="employees"
                      value={values.employees}
                      onChange={setField('employees')}
                      aria-invalid={Boolean(errors.employees)}
                      aria-describedby={errors.employees ? `${uid}-employees-error` : undefined}
                      className={cx(inputClass(Boolean(errors.employees)), 'appearance-none pr-10')}
                      style={{
                        backgroundImage:
                          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23777B75' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 0.85rem center',
                        backgroundSize: '1.1rem',
                      }}
                    >
                      <option value="" disabled>
                        Select a team size
                      </option>
                      {EMPLOYEE_BANDS.map((band) => (
                        <option key={band} value={band}>
                          {band}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field
                    label="Anything we should know?"
                    htmlFor={`${uid}-notes`}
                    hint="Optional"
                  >
                    <textarea
                      id={`${uid}-notes`}
                      name="notes"
                      rows={3}
                      placeholder="Which inventory system do you run today? How many warehouses?"
                      value={values.notes}
                      onChange={setField('notes')}
                      className={cx(inputClass(false), 'resize-none')}
                    />
                  </Field>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon="arrow-right"
                    loading={status === 'submitting'}
                    disabled={status === 'submitting'}
                    className="mt-1 w-full"
                  >
                    {status === 'submitting' ? 'Submitting' : copy.submit}
                  </Button>

                  <p className="flex items-start gap-2 text-[0.75rem] leading-relaxed text-ash">
                    <Icon name="shield" className="mt-px h-4 w-4 shrink-0 text-sage-deep" />
                    Prototype enquiry flow for a hiring assignment. No payment is taken and no
                    card details are collected at any point.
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
