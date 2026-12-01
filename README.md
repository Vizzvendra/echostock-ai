# EchoStock AI — premium ecommerce website

**Your warehouse. Your voice. Your control.**

A complete, responsive marketing and ecommerce site for **EchoStock AI**, a hands-free
warehouse inventory assistant built around **Dash Echo Smart Glasses**.

Frontend-only prototype: React + Vite + Tailwind CSS + Framer Motion + React Three Fiber.

---

## 1. Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

Node 18+ is required (developed on Node 22).

---

## 2. What is on the page

Sections appear in this order, each one its own component in `src/components/sections/`:

| # | Section | Component |
|---|---|---|
| 1 | Sticky navigation, scroll-spy, mobile drawer | `Navbar.jsx` |
| 2 | First screen: six image slides, heading, one-line description, price, Buy Now | `Hero.jsx`, `ProductCarousel.jsx` |
| 3 | Single-product buy box + hover-spin turntable | `ProductBuyBox.jsx` |
| 4 | Hardware deep dive + drag-to-rotate viewer | `HardwareDeepDive.jsx` |
| 5 | Who it's for — owners, inventory managers, picking teams | `TargetCustomers.jsx` |
| 6 | The warehouse problem — three image-and-text spreads | `ProblemSection.jsx` |
| 7 | The solution — glasses → AI → inventory system → audio | `SolutionSection.jsx` |
| 8 | Five real warehouse use cases, editorial layout | `WarehouseUseCases.jsx` |
| 9 | How it works — animated four-step timeline | `HowItWorks.jsx` |
| 10 | Interactive AI demonstration | `AIDemo.jsx` |
| 11 | Six product capabilities, Smart Location Tracking featured | `Features.jsx` |
| 12 | Industry validation (DHL Supply Chain) | `IndustryValidation.jsx` |
| 13 | Benefits | `Benefits.jsx` |
| 14 | Purchase / enquiry close | `PurchaseSection.jsx` |
| 15 | Footer | `Footer.jsx` |
| — | Mock checkout, opened by every Buy Now | `CheckoutModal.jsx` |
| — | Demo / volume-pricing enquiry | `EnquiryModal.jsx` |
| — | Persistent mobile buy bar | `StickyBuyBar.jsx` |

### It is a product display page, not a catalogue

One product, one price, one buy box. The glasses and the assistant are
presented as what is *included* in that single purchase, not as two things to
choose between. The first screen follows the required order exactly — image
slides, heading, one-line description, Buy Now — and on a 375×812 phone all
four fit within the first viewport.

Buy Now opens a mock checkout (quantity, order summary, two fields, order
reference). The demo and volume-pricing paths keep the B2B qualification
questions, so they never get in the way of a straightforward purchase.

---

## 3. Project structure

```
src/
  components/
    sections/      one file per page section (list above)
    scenes/        the illustration system (see §5)
    three/         WebGL: procedural Dash Echo model, canvas, lazy loader
    ui/            Button, Section, Reveal, Stagger, TiltCard, LocationChip,
                   Badge, Waveform, Icon
  context/
    EnquiryContext.jsx   open the enquiry flow from any CTA, with intent
  data/
    site.js        ALL page copy, in one place
    media.js       ALL imagery, in one place (see §5)
  hooks/
    useEnvironment.js    3D capability detection, media queries,
                         scroll spy, body scroll lock
  App.jsx  main.jsx  index.css
```

Design tokens (the full brand palette, type scale, shadows, easing) live in
`src/index.css` under `@theme`. Tailwind v4 is configured in CSS — there is no
`tailwind.config.js`.

### Colour palette

Warm ivory `#FAF9F6` · soft off-white `#F5F3EE` · light sand `#EAE5DA` ·
warm stone `#D8D2C7` · muted sage `#A8B5A0` · deep forest green `#354B40` ·
charcoal `#292D2A` · soft grey `#777B75` · white `#FFFFFF`.

No purple, violet or indigo appears anywhere — not in a background, button,
border, animation or decorative element. No neon, no glow, no dark-mode AI
aesthetic, no beige-and-orange.

Typography: **Manrope** for display, **Inter** for body.

---

## 3a. Pricing — one value to fill in

No price is invented anywhere in this project. `PRODUCT.price` in
`src/data/site.js` is the single definition:

```js
price: {
  amount: null,        // set to the figure from the official Dash Echo listing
  currency: 'INR',     // and the matching ISO currency code
  locale: 'en-IN',
  ...
}
```

While `amount` is `null`, every price slot renders **"Price on request"** and
the checkout confirms the total afterwards. Set it once and the hero, the buy
box, the sticky mobile bar and the checkout line totals all fill in together.

> The figure was not taken from dashglasses.com/echo: that host returned
> HTTP 429 on every attempt, so the live price is still unknown here.

---

## 4. The 3D layer

- `three/GlassesModel.jsx` builds the Dash Echo glasses procedurally from
  three.js primitives — frame, lenses, temple electronics housings, open-ear
  speaker grilles, camera module, microphone ports, nose pads. Nothing is
  downloaded at runtime; there is no GLB to go missing.
- `three/GlassesCanvas.jsx` is the stage, with three deliberately different
  presentations so the page never shows the same trick twice:
  - **hero** — wide neutral studio, the product floating with a contact
    shadow, drifting on its own and reacting softly to the pointer.
  - **spin** (buy box) — a close telephoto crop lit like an editorial product
    shot, warm key from the left and a sage rim from behind, no plinth and no
    shadow. The pointer scrubs a turntable along one axis, with a scrub track
    beneath it; move away and it drifts back by itself.
  - **orbit** (hardware deep dive) — the technical viewer: full product on a
    neutral sweep, grab and throw it in any direction, spring return, reset
    button, numbered spec list mirrored to the opposite side of the layout.
- Rendering **pauses** whenever the canvas leaves the viewport
  (`IntersectionObserver` → `frameloop="never"`).
- `three/LazyGlassesCanvas.jsx` code-splits it. `three` + `@react-three/fiber`
  are roughly 290 kB gzipped and are **only fetched on devices that will
  actually render 3D**.

`useCanRender3D()` enables 3D only when all of the following hold: WebGL is
available, more than 2 CPU cores and at least 4 GB of reported memory, a fine
pointer, a viewport of at least 768 px, and `prefers-reduced-motion` is not
set. Everywhere else the site shows a layered parallax presentation instead,
and says so in plain language rather than silently degrading.

Scroll-based storytelling: hero pointer parallax, scroll depth and the buy
box's turntable position are written to refs (and a CSS variable) and read
inside `useFrame`, so none of them ever triggers a React render.

On devices without WebGL the two viewers still differ: the buy box shows a
macro crop of the product, the deep dive shows the full annotated view.

---

## 5. Imagery — and where the real photographs go

**Every visual slot on the site is declared in one file: `src/data/media.js`.**

Each slot resolves to either a `scene` (a vector illustration drawn from the
brand palette and shipped in the repo) or a `photo` (an imported image file,
which takes priority whenever it is present). There are no external image
requests, no broken links and no "placeholder.png" anywhere.

### Dropping in the official Dash Echo product photography

1. Save the files into `src/assets/photos/`.
2. Import them at the top of `src/data/media.js`.
3. Set `photo:` on the matching slot.

```js
import dashEchoFront from '../assets/photos/dash-echo-front.jpg'

'product-glasses': { scene: 'glasses-studio', photo: dashEchoFront, hardware: true, alt: '…' },
```

Nothing else changes — `<Visual slot="…" />` reads this map.

The two slots marked `hardware: true` (`product-glasses`, `hero-glasses`) are
the ones that **must** be replaced with real photography. Until they are, the
site states in the product showcase that what is shown is a rendering of the
described hardware and not a photograph of the device. The 3D model is
described the same way. No invented pair of glasses is passed off as Dash Echo.

---

## 6. Product accuracy

These constraints are enforced in the copy, and the relevant disclaimers are
visible on the page rather than buried:

- The camera is described as taking **still images / snapshots**. No live
  video streaming is claimed.
- No AR overlays and no continuous visual monitoring are claimed.
- Location answers are stated to depend on accurate warehouse inventory and
  location data, with QR-coded rack labels offered as a way to verify physical
  positions.
- The glasses are never described as independently knowing the warehouse layout.
- EchoStock AI is described as an **interface to an existing warehouse
  inventory system, not a replacement for a WMS**.
- The DHL Supply Chain 25% figure is attributed to DHL, labelled as external
  industry validation, and explicitly *not* claimed for EchoStock AI. DHL is
  not described as a customer.
- No prices, discounts, ratings, reviews, subscription plans or availability
  are invented. The page shows a real price only once `PRODUCT.price.amount`
  is filled in from the official listing; until then it reads "Price on
  request" and the checkout confirms the total.
- The AI demonstration is labelled a front-end simulation with no device,
  microphone or database connected.
- "Buy Now" opens a demonstration checkout and says so, on the buy box, in
  the checkout itself and on the confirmation. No payment gateway, no card
  fields, nothing charged.

---

## 7. Accessibility and motion

- Semantic landmarks (`header`, `main`, `nav`, `section`, `footer`), one `h1`,
  a skip link, and labelled regions.
- Full keyboard support: focus-visible rings, arrow-key carousel navigation,
  Escape to close the modal and drawer, and a focus trap inside the modal.
- Form fields use real labels, `aria-invalid`, `aria-describedby` and
  `role="alert"` error messages; focus moves to the first invalid field.
- `prefers-reduced-motion` is respected globally in CSS **and** per component:
  reveals become no-ops, the carousel stops auto-advancing, the waveform
  renders as a static envelope, parallax is disabled and 3D is turned off.
- Decorative SVG is `aria-hidden`; meaningful scenes carry `role="img"` and a
  descriptive label.

## 8. Performance

- Initial JS is about 91 kB gzipped (app + Framer Motion); `three` and
  react-three-fiber are separate lazy chunks.
- `overflow-x: clip` on the root plus fixed aspect-ratio media containers mean
  no horizontal overflow and no layout shift as slides or scenes change.
- Scroll, pointer and resize listeners are passive; 3D stops when offscreen.
- Verified with no horizontal overflow and no console errors at 320, 375, 430,
  768, 1024, 1440 and 1920 px.

---

## 9. Deploying the frontend to Vercel

The project is already configured. `vercel.json` sets the SPA fallback rewrite.

**From the dashboard**

1. Push this folder to a Git repository and import it at
   [vercel.com/new](https://vercel.com/new).
2. Vercel detects Vite. Confirm the settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
3. Add environment variables under **Settings → Environment Variables** if you
   need them (see §11). They are optional — the site runs without any.
4. Deploy.

**From the CLI**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

There are no hardcoded `localhost` URLs in the source. The only network calls
the site can make are the Google Fonts stylesheet and, if
`VITE_API_BASE_URL` is set, the enquiry POST.

> Deployment has **not** been run from here — the production build is verified
> locally (`npm run build` succeeds and `npm run preview` serves it), but no
> Vercel deployment has been created, so nothing is live yet.

---

## 10. Adding a backend on Render later

No backend is needed for this prototype, so none was built. The frontend is
already shaped for one:

- The enquiry form posts to `${VITE_API_BASE_URL}/api/enquiries` when that
  variable is set, and falls back to the local simulation when it is not. That
  is the only integration point.
- When you are ready, add a separate `server/` package (Node.js + Express),
  deploy it as a Render **Web Service** (build `npm install`, start
  `node index.js`), and set `VITE_API_BASE_URL` to the Render URL in Vercel.
- On the API side: enable CORS for the Vercel domain only, validate the same
  fields the client validates, and keep every secret (mail provider key, CRM
  token, database URL) in Render's environment variables. Nothing secret
  belongs in a `VITE_`-prefixed variable, because those are compiled into the
  browser bundle.

So: **Vercel serves the static frontend from `dist/` on its CDN; Render would
host the Express API as a separate always-on service**, and the two are joined
only by `VITE_API_BASE_URL`.

---

## 11. Environment variables

Copy `.env.example` to `.env.local` and edit as needed. All of them are
optional.

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Base URL of the future enquiry API. Empty = local simulation. |
| `VITE_CONTACT_EMAIL` | Contact address for the enquiry success state. |

Only `VITE_`-prefixed variables reach the client, and everything that reaches
the client is public. Never put a secret in this file.
