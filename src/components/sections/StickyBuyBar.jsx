import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { PRODUCT, formatPrice } from '../../data/site.js'
import { useCommerce } from '../../context/EnquiryContext.jsx'
import { Button } from '../ui/Primitives.jsx'

/**
 * Persistent buy bar for phones.
 *
 * The page is built for traffic arriving from an Instagram video, where the
 * purchase decision is made on a small screen while scrolling. Once the hero
 * Buy Now has scrolled away there is always one in reach.
 *
 * Desktop does not need it — the buy box stays in view on the second screen —
 * so it is hidden from `lg` up.
 */
export default function StickyBuyBar() {
  const { openCheckout, checkoutOpen, isOpen: enquiryOpen } = useCommerce()
  const [past, setPast] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    const hero = document.getElementById('home')
    if (!hero || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setPast(!entry.isIntersecting),
      { rootMargin: '-45% 0px 0px 0px' }
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  // Stay out of the way while either modal is up.
  const visible = past && !checkoutOpen && !enquiryOpen
  const price = formatPrice()

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={reduce ? { opacity: 0 } : { y: '110%' }}
          animate={reduce ? { opacity: 1 } : { y: 0 }}
          exit={reduce ? { opacity: 0 } : { y: '110%' }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-[60] border-t border-stone/80 bg-ivory/95 backdrop-blur-xl lg:hidden"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <div className="container-px flex items-center gap-3 py-3">
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[0.9375rem] font-bold leading-tight text-charcoal">
                {price ?? 'Price on request'}
              </p>
              <p className="truncate text-[0.6875rem] leading-tight text-ash">
                {PRODUCT.shortName} · {price ? PRODUCT.price.unit : 'quoted with your order'}
              </p>
            </div>
            <Button
              variant="primary"
              size="md"
              icon="arrow-right"
              onClick={() => openCheckout(1)}
              className="shrink-0"
            >
              Buy Now
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
