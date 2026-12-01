import { BRAND, FOOTER_GROUPS } from '../../data/site.js'
import { useCommerce } from '../../context/EnquiryContext.jsx'
import { Button, cx } from '../ui/Primitives.jsx'
import Icon from '../ui/Icon.jsx'

function FooterMark() {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 44 22" className="h-6 w-12" aria-hidden="true">
        <rect x="2.2" y="6" width="16" height="11" rx="5.5" fill="none" stroke="#FAF9F6" strokeWidth="2.1" />
        <rect x="25.8" y="6" width="16" height="11" rx="5.5" fill="none" stroke="#FAF9F6" strokeWidth="2.1" />
        <path d="M18.2 10.4q3.8-2.4 7.6 0" fill="none" stroke="#FAF9F6" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M2.2 9.4Q0.4 6.6 1.6 4.4" fill="none" stroke="#A8B5A0" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M41.8 9.4Q43.6 6.6 42.4 4.4" fill="none" stroke="#A8B5A0" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="22" cy="18.6" r="1.5" fill="#A8B5A0" />
      </svg>
      <span className="font-display text-[1.0625rem] font-extrabold tracking-[0.13em] text-ivory">
        ECHOSTOCK<span className="text-sage"> AI</span>
      </span>
    </span>
  )
}

export default function Footer() {
  const { open: openEnquiry, openCheckout } = useCommerce()
  const year = new Date().getFullYear()

  const go = (href) => (event) => {
    event.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="shell container-px">
        <div className="grid gap-12 border-b border-ivory/10 py-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] lg:gap-16 lg:py-20">
          {/* brand block */}
          <div className="flex flex-col items-start">
            <FooterMark />
            <p className="mt-5 max-w-[30ch] font-display text-[1.25rem] font-semibold leading-snug text-ivory/90">
              {BRAND.tagline}
            </p>
            <p className="mt-4 max-w-[38ch] text-[0.875rem] leading-relaxed text-ivory/55">
              The hands-free inventory assistant for food, grocery and FMCG distribution
              warehouses, powered by {BRAND.hardware}.
            </p>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <Button variant="sage" size="md" icon="arrow-right" onClick={() => openCheckout(1)}>
                Buy Now
              </Button>
              <Button variant="light" size="md" onClick={() => openEnquiry('demo')}>
                Request a Demo
              </Button>
            </div>
          </div>

          {/* link groups */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h2 className="type-eyebrow text-sage">{group.title}</h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={go(link.href)}
                        className={cx(
                          'group inline-flex items-start gap-1 text-[0.8125rem] leading-snug text-ivory/60',
                          'transition-colors duration-200 hover:text-ivory'
                        )}
                      >
                        <span>{link.label}</span>
                        <Icon
                          name="arrow-up-right"
                          className="mt-px h-3 w-3 shrink-0 opacity-0 transition-opacity duration-200 group-hover:opacity-70"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* product-accuracy notes */}
        <div className="grid gap-6 border-b border-ivory/10 py-10 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: 'camera',
              text: 'The Dash Echo camera captures still images. EchoStock AI does not use live video streaming, AR overlays or continuous visual monitoring.',
            },
            {
              icon: 'pin',
              text: 'Location answers depend on your inventory and location data. QR-coded rack labels can be used to verify physical storage positions.',
            },
            {
              icon: 'database',
              text: 'EchoStock AI is an interface to an existing warehouse inventory system, not a replacement for a full WMS.',
            },
          ].map((note) => (
            <p key={note.text} className="flex items-start gap-2.5 text-[0.75rem] leading-relaxed text-ivory/45">
              <Icon name={note.icon} className="mt-px h-3.5 w-3.5 shrink-0 text-sage/70" />
              {note.text}
            </p>
          ))}
        </div>

        {/* bottom bar */}
        <div className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.75rem] text-ivory/45">
            © {year} EchoStock AI. All rights reserved.
          </p>
          <p className="text-[0.75rem] text-ivory/35">
            Prototype built for a hiring assignment. No payments are processed on this site.
          </p>
        </div>
      </div>
    </footer>
  )
}
