# Product photography

Drop the official Dash Echo product photographs here, then wire them up in
`src/data/media.js` (see section 5 of the project README).

```js
import dashEchoFront from '../assets/photos/dash-echo-front.jpg'

// in MEDIA:
'product-glasses': { scene: 'glasses-studio', photo: dashEchoFront, hardware: true, alt: '...' },
```

Suggested files:

- `dash-echo-front.jpg`   — hardware, front three-quarter, plain background
- `dash-echo-worn.jpg`    — the glasses worn on a warehouse floor
- `warehouse-racking.jpg` — racking with visible row / column / rack labels
- `fmcg-pallet.jpg`       — food and FMCG stock with batch and expiry labels

Export at roughly 1600px on the long edge and compress before committing; the
`<Visual>` component already sets `loading="lazy"` and `decoding="async"`.
