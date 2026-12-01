/**
 * ============================================================================
 *  SINGLE SWAP POINT FOR ALL IMAGERY
 * ============================================================================
 *
 * Every visual on the site is addressed by a slot name. Each slot resolves to
 * one of two things:
 *
 *   scene  — a vector scene drawn from the brand palette, shipped in the repo
 *            (src/components/scenes). No network request, nothing to break.
 *   photo  — an imported image file, which takes priority when present.
 *
 * TO DROP IN THE OFFICIAL DASH ECHO PRODUCT PHOTOGRAPHY
 * -----------------------------------------------------
 *   1. Save the files into `src/assets/photos/`
 *      (e.g. dash-echo-front.jpg, dash-echo-worn.jpg).
 *   2. Import them at the top of this file.
 *   3. Set `photo` on the matching slot(s) below.
 *
 * Nothing else in the codebase needs to change: the <Visual> component reads
 * this map. The hardware slots are listed first and marked, because those are
 * the ones that must show the real device rather than a rendering.
 *
 * Example:
 *   import dashEchoFront from '../assets/photos/dash-echo-front.jpg'
 *   ...
 *   'product-glasses': { scene: 'glasses-studio', photo: dashEchoFront, ... }
 */

export const MEDIA = {
  /* --- Dash Echo hardware. Replace with official product photography. ----- */
  'product-glasses': {
    scene: 'glasses-studio',
    photo: null,
    hardware: true,
    alt: 'Dash Echo Smart Glasses shown from the front, with the camera module, microphone ports and open-ear speaker housings visible.',
  },
  'hero-glasses': {
    scene: 'glasses-studio',
    photo: null,
    hardware: true,
    alt: 'Dash Echo Smart Glasses presented against a warm studio backdrop.',
  },

  /* --- Warehouse scenes --------------------------------------------------- */
  'hero-worker': {
    scene: 'worker',
    photo: null,
    alt: 'A warehouse manager wearing Dash Echo Smart Glasses on a modern warehouse floor.',
  },
  'hero-barcode': {
    scene: 'barcode',
    photo: null,
    alt: 'A barcode and QR code on a product carton being captured as a still image.',
  },
  'hero-voice-update': {
    scene: 'voice-update',
    photo: null,
    alt: 'A warehouse employee updating inventory with a voice command while holding a carton.',
  },
  'hero-rack': {
    scene: 'rack',
    photo: null,
    alt: 'Warehouse storage racks with Row 3, Column B, Rack B4 highlighted.',
  },
  'hero-fmcg': {
    scene: 'fmcg',
    photo: null,
    alt: 'Food and FMCG products on a pallet carrying batch and expiry labels.',
  },

  'product-assistant': {
    scene: 'worker',
    photo: null,
    alt: 'A warehouse employee using EchoStock AI through Dash Echo Smart Glasses.',
  },

  'customer-owner': { scene: 'owner', photo: null, alt: 'A warehouse owner reviewing stock performance above the warehouse floor.' },
  'customer-manager': { scene: 'manager', photo: null, alt: 'An inventory manager checking product locations and counts.' },
  'customer-picker': { scene: 'picker', photo: null, alt: 'A picking team member collecting stock onto a trolley.' },

  'problem-searching': { scene: 'searching', photo: null, alt: 'A worker searching along a long aisle of racking.' },
  'problem-manual': { scene: 'manual', photo: null, alt: 'A worker setting a carton down to type a count into a terminal.' },
  'problem-accuracy': { scene: 'accuracy', photo: null, alt: 'Inventory records that do not match the stock counted on the shelves.' },

  'case-rack': { scene: 'rack', photo: null, alt: 'Warehouse racking with the located position called out.' },
  'case-voice-update': { scene: 'voice-update', photo: null, alt: 'A spoken stock update being confirmed before it is committed.' },
  'case-barcode': { scene: 'barcode', photo: null, alt: 'A product identified from a still image of its barcode.' },
  'case-expiry': { scene: 'expiry', photo: null, alt: 'A list of product batches approaching their expiry dates.' },
  'case-dispatch': { scene: 'dispatch', photo: null, alt: 'A pallet at a loading bay being verified against a dispatch order.' },

  'benefits-floor': { scene: 'picker', photo: null, alt: 'A warehouse team working with both hands free.' },
  'feature-location': { scene: 'rack', photo: null, alt: 'Smart location tracking returning an exact row, column and rack.' },
}

/** Slots whose art must be replaced with real hardware photography. */
export const HARDWARE_SLOTS = Object.entries(MEDIA)
  .filter(([, value]) => value.hardware)
  .map(([key]) => key)
