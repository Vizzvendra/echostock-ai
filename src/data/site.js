export const BRAND = {
  name: 'ECHOSTOCK AI',
  tagline: 'Your warehouse. Your voice. Your control.',
  shortName: 'EchoStock AI',
  hardware: 'Dash Echo Smart Glasses',
}

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: "Who It's For", href: '#who-its-for' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#contact' },
]

/**
 * The single product this page sells.
 *
 * This is a product display page, not a catalogue: one product, one buy box,
 * one price. The hardware and the assistant are presented as what is included
 * in that one purchase rather than as two separate things to choose between.
 */
export const PRODUCT = {
  id: 'echostock-dash-echo',
  sku: 'ECHO-WH-01',
  name: 'EchoStock AI with Dash Echo Smart Glasses',
  shortName: 'EchoStock AI',
  oneLiner:
    'The hands-free inventory assistant your warehouse team wears.',

  /* --------------------------------------------------------------------
   * PRICE — THE ONLY PLACE A PRICE IS DEFINED
   *
   * `amount` is deliberately null. No price is invented anywhere in this
   * project; while this is null every price slot on the page renders
   * "Price on request" and the checkout confirms the total afterwards.
   *
   * To publish a price, set `amount` to the figure from the official Dash
   * Echo listing and `currency`/`locale` to match it. Nothing else needs
   * to change: the hero, the buy box, the sticky mobile bar and the
   * checkout totals all read from here.
   * -------------------------------------------------------------------- */
  price: {
    amount: null,
    currency: 'INR',
    locale: 'en-IN',
    unit: 'per pair, EchoStock AI assistant included',
    note: 'Volume pricing available for five pairs or more.',
  },

  /* What arrives in the box and what it connects to. */
  included: [
    {
      icon: 'glasses',
      label: 'Dash Echo Smart Glasses',
      detail: 'Noise-cancelling microphones, camera and open-ear speakers, one pair per worker.',
    },
    {
      icon: 'cpu',
      label: 'EchoStock AI assistant',
      detail: 'Voice and snapshot handling, product matching and the exact-location logic.',
    },
    {
      icon: 'database',
      label: 'Inventory system connection',
      detail: 'Reads and writes the records you already keep, rather than replacing them.',
    },
  ],

  /* The three things a buyer scanning the page needs to take away. */
  highlights: [
    { icon: 'mic', label: 'Ask out loud', detail: 'Hey Echo wake word, no screen to unlock' },
    { icon: 'pin', label: 'Get the exact rack', detail: 'Row, column and rack, spoken back' },
    { icon: 'camera', label: 'Confirm with a snapshot', detail: 'Still image of the barcode or label' },
  ],
}

/** Formats a price from PRODUCT.price, or null when no price is published. */
export function formatPrice(price = PRODUCT.price, { amount } = {}) {
  const value = amount ?? price.amount
  if (typeof value !== 'number' || Number.isNaN(value)) return null
  return new Intl.NumberFormat(price.locale, {
    style: 'currency',
    currency: price.currency,
    maximumFractionDigits: 0,
  }).format(value)
}

export const CUSTOMERS = [
  {
    id: 'owners',
    role: 'Warehouse Owners',
    scene: 'owner',
    summary:
      'You need to know what is actually in the building, not what the spreadsheet said last Friday.',
    points: [
      'Clear visibility into stock levels across the floor',
      'A read on how picking and dispatch are really performing',
      'Inventory records your team keeps current because it is easy to',
    ],
  },
  {
    id: 'managers',
    role: 'Inventory Managers',
    scene: 'manager',
    summary:
      'You own the accuracy of every record: locations, batches, expiry dates and counts.',
    points: [
      'Stock counts updated at the rack, not hours later at a desk',
      'Product locations stored down to row, column and rack',
      'Batch and expiry information retrievable in one question',
    ],
  },
  {
    id: 'pickers',
    role: 'Warehouse Picking Teams',
    scene: 'picker',
    summary:
      'You need the next item fast, and you need to be sure it is the right one before it leaves.',
    points: [
      'Ask where an item is and keep walking with both hands free',
      'Confirm the product with a camera snapshot of the label',
      'Check the quantity against the dispatch order before loading',
    ],
  },
]

export const PROBLEMS = [
  {
    id: 'finding',
    stat: 'Row after row',
    title: 'Finding products',
    body: 'A picker who does not know the exact rack walks the aisle, reads shelf labels and asks a colleague. Repeat that across a shift and a sizeable part of the day goes into searching rather than moving inventory.',
    scene: 'searching',
  },
  {
    id: 'updates',
    stat: 'Hands occupied',
    title: 'Manual stock updates',
    body: 'Receiving stock means putting the carton down, finding a phone or walking to a terminal, typing the count and coming back. The interruption is small each time and expensive all day.',
    scene: 'manual',
  },
  {
    id: 'accuracy',
    stat: 'Trust erodes',
    title: 'Inventory inaccuracies',
    body: 'Quantities that do not match, pallets put away in the wrong bay and expiry dates nobody checked in time. Once records stop being reliable, every team starts working around them.',
    scene: 'accuracy',
  },
]

export const USE_CASES = [
  {
    id: 'find',
    index: '01',
    kicker: 'Location guidance',
    title: 'Find a product instantly',
    scene: 'rack',
    featured: true,
    dialogue: [
      { from: 'worker', text: 'Hey Echo, where can I find Basmati Rice?' },
      {
        from: 'echo',
        text: 'Your Basmati Rice is located at Row 3, Column B, Rack B4. Available stock: 250 units.',
        location: { row: '3', column: 'B', rack: 'B4', stock: '250 units' },
      },
    ],
    benefit: 'Workers spend less time searching for products.',
  },
  {
    id: 'update',
    index: '02',
    kicker: 'Inventory updates',
    title: 'Update inventory without putting the carton down',
    scene: 'voice-update',
    dialogue: [
      { from: 'worker', text: 'We received 50 additional units of Basmati Rice.' },
      { from: 'echo', text: 'Should I update the stock to 300 units?' },
      { from: 'worker', text: 'Confirm.' },
      { from: 'echo', text: 'Inventory successfully updated.' },
    ],
    benefit: 'Hands-free stock updates without repeatedly using a phone or computer.',
  },
  {
    id: 'identify',
    index: '03',
    kicker: 'Product identification',
    title: 'Identify a product from a snapshot',
    scene: 'barcode',
    dialogue: [
      { from: 'worker', text: 'Hey Echo, identify this product.' },
      { from: 'note', text: 'The worker captures a still image of the barcode or QR code.' },
      { from: 'echo', text: 'Product identified: Basmati Rice, 5 kg pack.' },
    ],
    benefit: 'Quick product identification and retrieval of inventory details.',
  },
  {
    id: 'expiry',
    index: '04',
    kicker: 'Batch and expiry',
    title: 'Stay ahead of expiry dates',
    scene: 'expiry',
    dialogue: [
      { from: 'worker', text: 'Which products expire in the next 15 days?' },
      {
        from: 'echo',
        text: 'Summarising the relevant batches from your inventory database, oldest first.',
      },
    ],
    benefit: 'Better visibility into expiry information.',
  },
  {
    id: 'dispatch',
    index: '05',
    kicker: 'Dispatch verification',
    title: 'Verify before it leaves the dock',
    scene: 'dispatch',
    dialogue: [
      { from: 'worker', text: 'Check this product and quantity against dispatch order 4482.' },
      {
        from: 'echo',
        text: 'Reporting whether the captured product and counted quantity match the order on file.',
      },
    ],
    benefit: 'Help reduce picking and dispatch mistakes.',
  },
]

export const STEPS = [
  {
    id: 'speak',
    label: 'Speak',
    icon: 'mic',
    headline: 'Hey Echo, where can I find Basmati Rice?',
    body: 'The wake word opens the microphone on the Dash Echo glasses. No app to open, no screen to unlock, no gloves to remove.',
  },
  {
    id: 'understand',
    label: 'AI understands',
    icon: 'cpu',
    headline: 'The request is interpreted and the inventory is searched',
    body: 'The connected AI system works out what was asked and queries your warehouse inventory database for the matching product record.',
  },
  {
    id: 'location',
    label: 'Get exact location',
    icon: 'pin',
    headline: 'Row 3, Column B, Rack B4. 250 units available.',
    body: 'The answer comes back through the open-ear speakers, with the stored location read out in the same terms your racks are labelled.',
  },
  {
    id: 'action',
    label: 'Take action',
    icon: 'check',
    headline: 'Pick it, verify it, or update the count',
    body: 'The worker walks to the rack, confirms the product with a camera snapshot of the label, or updates stock with a spoken command.',
  },
]

export const DEMO_SCRIPT = [
  { from: 'worker', text: 'Hey Echo, where is Basmati Rice?', dwell: 2000 },
  {
    from: 'echo',
    text: 'Found it! Row 3, Column B, Rack B4. 250 units available.',
    location: { row: '3', column: 'B', rack: 'B4', stock: '250 units' },
    dwell: 3200,
  },
  { from: 'worker', text: 'We received 50 additional units.', dwell: 2000 },
  { from: 'echo', text: 'Should I update the stock to 300 units?', dwell: 2400 },
  { from: 'worker', text: 'Confirm.', dwell: 1500 },
  { from: 'echo', text: 'Inventory successfully updated.', confirm: true, dwell: 2200 },
]

export const FEATURES = [
  {
    id: 'location',
    title: 'Smart Location Tracking',
    icon: 'pin',
    body: 'The capability warehouse teams feel on day one. Ask for any product and EchoStock AI reads back the stored position in your own labelling scheme, row, column and rack, so a new picker finds it as fast as a ten-year veteran.',
    detail:
      'Location answers are only as good as the location data behind them. EchoStock AI reads from your existing inventory records, and QR-coded rack labels can be used to verify that the physical position matches what is stored.',
  },
  {
    id: 'identify',
    title: 'Smart Product Identification',
    icon: 'scan',
    body: 'A still image of a barcode, QR code or pack label is enough to pull up the product record, pack size and current stock.',
  },
  {
    id: 'voice-inventory',
    title: 'Voice-Based Inventory Management',
    icon: 'mic',
    body: 'Receive, move or adjust stock by speaking. EchoStock AI reads the proposed change back and waits for confirmation before it commits anything.',
  },
  {
    id: 'expiry',
    title: 'Expiry and Batch Management',
    icon: 'calendar',
    body: 'Ask which batches are approaching expiry and get a spoken summary drawn from the batch data already held in your inventory system.',
  },
  {
    id: 'dispatch',
    title: 'Dispatch Verification',
    icon: 'shield',
    body: 'Check a captured product and counted quantity against an open dispatch order before the pallet moves to the loading bay.',
  },
  {
    id: 'insights',
    title: 'AI Warehouse Insights',
    icon: 'chart',
    body: 'Questions your managers ask every week, such as fast movers, slow movers and where the gaps are, answered from the same inventory data.',
  },
]

export const BENEFITS = [
  {
    id: 'hands-free',
    icon: 'hand',
    title: 'Hands-free warehouse operations',
    body: 'Cartons stay in hands and gloves stay on. The interface is the worker voice.',
  },
  {
    id: 'faster',
    icon: 'zap',
    title: 'Faster product location and retrieval',
    body: 'An exact row, column and rack replaces walking the aisle to read shelf labels.',
  },
  {
    id: 'switching',
    icon: 'smartphone',
    title: 'Less switching between devices',
    body: 'Fewer trips to a terminal and fewer phone unlocks in the middle of physical work.',
  },
  {
    id: 'visibility',
    icon: 'eye',
    title: 'Better inventory visibility',
    body: 'Stock levels, batches and expiry windows are one spoken question away.',
  },
  {
    id: 'records',
    icon: 'grid',
    title: 'Organised storage and location records',
    body: 'Put-away positions are captured as they happen, so the record stays worth trusting.',
  },
  {
    id: 'reliable',
    icon: 'check',
    title: 'More reliable inventory updates',
    body: 'Spoken changes are confirmed out loud before they are written to your system.',
  },
]

export const EMPLOYEE_BANDS = [
  '1 to 10 employees',
  '11 to 50 employees',
  '51 to 200 employees',
  '201 to 500 employees',
  'More than 500 employees',
]

export const FOOTER_GROUPS = [
  {
    title: 'Products',
    links: [
      { label: 'Dash Echo Smart Glasses', href: '#products' },
      { label: 'EchoStock AI Assistant', href: '#products' },
      { label: 'Explore EchoStock AI', href: '#products' },
      { label: 'Request pricing', href: '#contact' },
    ],
  },
  {
    title: 'Features',
    links: [
      { label: 'Smart Location Tracking', href: '#features' },
      { label: 'Product identification', href: '#features' },
      { label: 'Voice inventory updates', href: '#features' },
      { label: 'Expiry and batch management', href: '#features' },
    ],
  },
  {
    title: 'How it works',
    links: [
      { label: 'From voice to action', href: '#how-it-works' },
      { label: 'Interactive demo', href: '#demo' },
      { label: 'Warehouse use cases', href: '#use-cases' },
      { label: 'Industry validation', href: '#validation' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Request a demo', href: '#contact' },
      { label: "Who it's for", href: '#who-its-for' },
      { label: 'The warehouse problem', href: '#problem' },
      { label: 'Benefits', href: '#benefits' },
    ],
  },
]
