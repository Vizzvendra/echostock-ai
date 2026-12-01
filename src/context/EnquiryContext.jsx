import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const CommerceContext = createContext(null)

/**
 * Holds both purchase paths so any CTA anywhere on the page can open the
 * right one without prop drilling.
 *
 *   checkout — the primary path. "Buy Now" goes straight here, because a
 *              visitor arriving from the Instagram video came to buy.
 *   enquiry  — the secondary path, for a demo or volume pricing. This is
 *              where the B2B qualification questions live, so they never
 *              get in the way of a straightforward purchase.
 */
export function CommerceProvider({ children }) {
  // The state flags are `isOpen` / `checkoutOpen`, deliberately distinct from
  // the `open()` action, so spreading them into one value cannot shadow either.
  const [enquiry, setEnquiry] = useState({ isOpen: false, intent: 'demo' })
  const [checkout, setCheckout] = useState({ isOpen: false, quantity: 1 })

  const open = useCallback((intent = 'demo') => setEnquiry({ isOpen: true, intent }), [])
  const close = useCallback(() => setEnquiry((s) => ({ ...s, isOpen: false })), [])

  const openCheckout = useCallback(
    (quantity = 1) => setCheckout({ isOpen: true, quantity: Math.max(1, quantity) }),
    []
  )
  const closeCheckout = useCallback(() => setCheckout((s) => ({ ...s, isOpen: false })), [])

  const value = useMemo(
    () => ({
      ...enquiry,
      open,
      close,
      checkoutOpen: checkout.isOpen,
      checkoutQuantity: checkout.quantity,
      openCheckout,
      closeCheckout,
    }),
    [enquiry, checkout, open, close, openCheckout, closeCheckout]
  )

  return <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>
}

export function useCommerce() {
  const ctx = useContext(CommerceContext)
  if (!ctx) throw new Error('useCommerce must be used inside a CommerceProvider')
  return ctx
}

/** Kept so existing call sites reading the enquiry flow stay unchanged. */
export const useEnquiry = useCommerce

export const INTENTS = {
  demo: {
    eyebrow: 'Request a demo',
    title: 'See EchoStock AI in your warehouse',
    lead: 'Share a few details and the team will arrange a walkthrough of the voice, snapshot and location workflows against your own inventory setup.',
    submit: 'Request Demo',
  },
  pricing: {
    eyebrow: 'Volume pricing',
    title: 'Pricing for a whole team',
    lead: 'Kitting out a floor rather than a person? Tell us the basics and we will put a volume quote together.',
    submit: 'Request Pricing',
  },
}
