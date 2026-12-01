import {
  Barcode,
  Carton,
  Ceiling,
  Chip,
  Figure,
  Floor,
  PALETTE,
  Pallet,
  QrPlate,
  Sack,
  SceneFrame,
  Shadow,
} from './parts.jsx'

/**
 * Studio presentation of the Dash Echo Smart Glasses.
 *
 * NOTE ON ACCURACY: this is a schematic, brand-consistent rendering used so
 * the site ships complete. It is not a photograph of the hardware, and the
 * single swap point in `src/data/media.js` replaces it with the official
 * Dash Echo product photography when those files are added to the project.
 */
export function GlassesStudioScene({ className, caption = true }) {
  const uid = 'glasses-studio'
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="Studio presentation of the Dash Echo Smart Glasses"
      defs={
        <>
          <linearGradient id={`${uid}-frame`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3C5447" />
            <stop offset="55%" stopColor={PALETTE.forest} />
            <stop offset="100%" stopColor="#24332B" />
          </linearGradient>
          <linearGradient id={`${uid}-lens`} x1="0.1" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor={PALETTE.white} stopOpacity="0.72" />
            <stop offset="42%" stopColor={PALETTE.sage} stopOpacity="0.42" />
            <stop offset="100%" stopColor={PALETTE.forest} stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={PALETTE.stone} />
            <stop offset="50%" stopColor={PALETTE.white} />
            <stop offset="100%" stopColor={PALETTE.stone} />
          </linearGradient>
          <radialGradient id={`${uid}-pedestal`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor={PALETTE.charcoal} stopOpacity="0.2" />
            <stop offset="100%" stopColor={PALETTE.charcoal} stopOpacity="0" />
          </radialGradient>
        </>
      }
    >
      {/* backdrop sweep */}
      <ellipse cx="480" cy="300" rx="400" ry="260" fill={PALETTE.white} opacity="0.85" />
      <ellipse cx="480" cy="560" rx="330" ry="54" fill={`url(#${uid}-pedestal)`} />

      {/* contact shadow */}
      <ellipse cx="480" cy="512" rx="228" ry="20" fill={PALETTE.charcoal} opacity="0.1" />

      <g transform="translate(480 336)">
        {/* temples, drawn first so the rims sit over the hinge */}
        {[-1, 1].map((side) => (
          <g key={side}>
            <path
              d={`M${206 * side} -12 L${262 * side} -12 q${18 * side} 0 ${22 * side} 16 L${296 * side} 54`}
              fill="none"
              stroke={`url(#${uid}-frame)`}
              strokeWidth="17"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* electronics + open-ear speaker housing */}
            <rect
              x={side === -1 ? -284 : 218}
              y="-30"
              width="66"
              height="36"
              rx="17"
              fill={`url(#${uid}-frame)`}
            />
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={(side === -1 ? -272 : 230) + i * 15}
                y="-20"
                width="6"
                height="16"
                rx="3"
                fill={PALETTE.sage}
                opacity="0.8"
              />
            ))}
            <text
              x={side === -1 ? -251 : 251}
              y="2"
              textAnchor="middle"
              fontFamily="Manrope, sans-serif"
              fontSize="8.5"
              fontWeight="800"
              letterSpacing="0.14em"
              fill={PALETTE.ivory}
              opacity="0.82"
            >
              {side === -1 ? 'ECHO' : 'DASH'}
            </text>
          </g>
        ))}

        {/* bridge */}
        <path
          d="M-34 -30 q34 -26 68 0"
          fill="none"
          stroke={`url(#${uid}-frame)`}
          strokeWidth="15"
          strokeLinecap="round"
        />

        {/* rims and lenses */}
        {[-1, 1].map((side) => {
          const x = side === -1 ? -206 : 30
          return (
            <g key={side}>
              <rect x={x} y="-56" width="176" height="108" rx="48" fill={`url(#${uid}-lens)`} />
              <rect
                x={x}
                y="-56"
                width="176"
                height="108"
                rx="48"
                fill="none"
                stroke={`url(#${uid}-frame)`}
                strokeWidth="13"
              />
              <path
                d={`M${x + 22} ${28} q28 -52 92 -62`}
                fill="none"
                stroke={PALETTE.white}
                strokeWidth="8"
                opacity="0.55"
                strokeLinecap="round"
              />
            </g>
          )
        })}

        {/* nose pads */}
        <path d="M-26 -8 q-10 16 -4 30" fill="none" stroke={PALETTE.stone} strokeWidth="6" strokeLinecap="round" />
        <path d="M26 -8 q10 16 4 30" fill="none" stroke={PALETTE.stone} strokeWidth="6" strokeLinecap="round" />

        {/* camera module on the outer left rim */}
        <g>
          <rect x="-230" y="-82" width="62" height="32" rx="15" fill={`url(#${uid}-frame)`} />
          <circle cx="-212" cy="-66" r="10" fill={PALETTE.charcoal} />
          <circle cx="-212" cy="-66" r="5.5" fill={PALETTE.forestSoft} />
          <circle cx="-214.5" cy="-69" r="2.2" fill={PALETTE.white} opacity="0.9" />
          <circle cx="-186" cy="-66" r="4" fill={PALETTE.sage} />
        </g>

        {/* microphone ports along the lower rims */}
        {[-150, -118, 118, 150].map((x) => (
          <circle key={x} cx={x} cy="60" r="3.6" fill={PALETTE.charcoal} opacity="0.55" />
        ))}
      </g>

      {caption && (
        <>
          <Chip x={88} y={128} w={236} h={46} title="VOICE INPUT" value="Hey Echo wake word" />
          <Chip x={640} y={190} w={232} h={46} title="CAMERA" value="Still-image snapshots" />
          <Chip x={104} y={548} w={236} h={46} title="AUDIO" value="Open-ear speakers" />
        </>
      )}
    </SceneFrame>
  )
}

/** Scenario 3 / hero slide 3 — identifying a product from a code snapshot. */
export function BarcodeScene({ className }) {
  const uid = 'barcode'
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="A barcode and QR code on a product carton being captured as a still image"
      defs={
        <linearGradient id={`${uid}-capture`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={PALETTE.sage} stopOpacity="0.45" />
          <stop offset="100%" stopColor={PALETTE.sage} stopOpacity="0.05" />
        </linearGradient>
      }
    >
      <ellipse cx="480" cy="330" rx="420" ry="280" fill={PALETTE.white} opacity="0.7" />

      {/* the carton, close up */}
      <g transform="translate(250 180)">
        <rect x="0" y="0" width="420" height="340" rx="10" fill={PALETTE.sand} />
        <rect x="0" y="0" width="420" height="340" rx="10" fill="none" stroke={PALETTE.ash} strokeWidth="2" opacity="0.4" />
        <rect x="196" y="0" width="28" height="340" fill={PALETTE.stone} opacity="0.8" />
        <rect x="34" y="34" width="150" height="12" rx="6" fill={PALETTE.ash} opacity="0.35" />
        <rect x="34" y="58" width="104" height="9" rx="4.5" fill={PALETTE.ash} opacity="0.25" />

        <text x="34" y="124" fontFamily="Manrope, sans-serif" fontSize="26" fontWeight="800" fill={PALETTE.charcoal}>
          BASMATI RICE
        </text>
        <text x="34" y="152" fontFamily="Inter, sans-serif" fontSize="15" fill={PALETTE.ash}>
          5 kg pack
        </text>

        {/* label panel with both codes */}
        <rect x="34" y="178" width="352" height="128" rx="8" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.4" />
        <Barcode x={56} y={204} w={176} h={56} />
        <text x={56} y={288} fontFamily="Inter, sans-serif" fontSize="11" letterSpacing="0.14em" fill={PALETTE.ash}>
          8 901234 567890
        </text>
        <QrPlate x={272} y={200} size={88} />
      </g>

      {/* capture frame brackets */}
      <g stroke={PALETTE.forest} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M268 352 v-42 h42" />
        <path d="M652 352 v-42 h-42" />
        <path d="M268 420 v42 h42" />
        <path d="M652 420 v42 h-42" />
      </g>
      <rect x="268" y="352" width="384" height="110" fill={`url(#${uid}-capture)`} opacity="0.7" />

      <Chip x={92} y={120} w={250} h={46} title="SPOKEN COMMAND" value="Hey Echo, identify this" />
      <g>
        <rect x="604" y="576" width="300" height="94" rx="16" fill={PALETTE.forest} />
        <text x="630" y="608" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.16em" fill={PALETTE.sage}>
          PRODUCT IDENTIFIED
        </text>
        <text x="630" y="636" fontFamily="Manrope, sans-serif" fontSize="19" fontWeight="700" fill={PALETTE.ivory}>
          Basmati Rice, 5 kg pack
        </text>
        <text x="630" y="658" fontFamily="Inter, sans-serif" fontSize="12" fill={PALETTE.sage}>
          Still image, not a video stream
        </text>
      </g>
    </SceneFrame>
  )
}

/** Scenario 2 / hero slide 4 — a spoken stock update, confirmed out loud. */
export function VoiceUpdateScene({ className }) {
  const uid = 'voice-update'
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="A warehouse employee updating inventory with a voice command while holding a carton"
    >
      <Ceiling uid={uid} />
      <Floor y={552} />

      {/* racking behind */}
      <g opacity="0.7">
        <rect x="36" y="162" width="340" height="390" fill={PALETTE.offwhite} stroke={PALETTE.stone} strokeWidth="2" />
        {[250, 342, 434, 526].map((y) => (
          <rect key={y} x="36" y={y} width="340" height="8" fill={PALETTE.stone} />
        ))}
        <Sack x={58} y={192} w={76} h={56} />
        <Sack x={148} y={192} w={76} h={56} />
        <Carton x={238} y={192} w={76} h={56} tone={PALETTE.offwhite} />
        <Carton x={58} y={284} w={76} h={56} />
        <Sack x={148} y={284} w={76} h={56} tone={PALETTE.sand} />
        <Carton x={238} y={284} w={76} h={56} />
        <Sack x={58} y={376} w={76} h={56} />
        <Carton x={148} y={376} w={76} h={56} tone={PALETTE.offwhite} />
        <Sack x={238} y={376} w={76} h={56} />
      </g>

      <Pallet x={660} y={566} w={210} />
      <Carton x={676} y={508} w={82} h={58} />
      <Carton x={768} y={508} w={82} h={58} tone={PALETTE.offwhite} />
      <Sack x={722} y={452} w={82} h={56} />

      <Shadow cx={468} cy={636} rx={62} ry={11} />
      <Figure x="468" y="512" scale={1.08} glasses carrying facing="right" />

      {/* spoken command */}
      <g>
        <rect x="112" y="92" width="330" height="76" rx="22" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.5" />
        <path d="M168 168 l6 24 l26 -24 Z" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.5" />
        <path d="M170 168 h30" stroke={PALETTE.white} strokeWidth="3" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect
            key={i}
            x={140 + i * 9}
            y={120 - [8, 16, 22, 12, 26, 14, 18, 9][i] / 2}
            width="4"
            height={[8, 16, 22, 12, 26, 14, 18, 9][i]}
            rx="2"
            fill={PALETTE.sageDeep}
            opacity="0.9"
          />
        ))}
        <text x="226" y="118" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.14em" fill={PALETTE.ash}>
          WORKER
        </text>
        <text x="226" y="142" fontFamily="Manrope, sans-serif" fontSize="15" fontWeight="700" fill={PALETTE.charcoal}>
          We received 50 more units
        </text>
      </g>

      {/* assistant confirmation panel */}
      <g>
        <rect x="548" y="128" width="356" height="196" rx="20" fill={PALETTE.forest} />
        <text x="576" y="164" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.16em" fill={PALETTE.sage}>
          ECHOSTOCK AI
        </text>
        <text x="576" y="192" fontFamily="Manrope, sans-serif" fontSize="17" fontWeight="700" fill={PALETTE.ivory}>
          Update stock to 300 units?
        </text>

        <g>
          <rect x="576" y="212" width="134" height="62" rx="12" fill={PALETTE.ivory} opacity="0.12" />
          <text x="592" y="234" fontFamily="Inter, sans-serif" fontSize="9.5" letterSpacing="0.12em" fill={PALETTE.sage}>
            CURRENT
          </text>
          <text x="592" y="260" fontFamily="Manrope, sans-serif" fontSize="22" fontWeight="800" fill={PALETTE.ivory}>
            250
          </text>
          <path d="M724 244 h30" stroke={PALETTE.sage} strokeWidth="3" strokeLinecap="round" />
          <path d="M748 238 l8 6 l-8 6" fill="none" stroke={PALETTE.sage} strokeWidth="3" strokeLinecap="round" />
          <rect x="770" y="212" width="112" height="62" rx="12" fill={PALETTE.sage} opacity="0.3" />
          <text x="786" y="234" fontFamily="Inter, sans-serif" fontSize="9.5" letterSpacing="0.12em" fill={PALETTE.sage}>
            PROPOSED
          </text>
          <text x="786" y="260" fontFamily="Manrope, sans-serif" fontSize="22" fontWeight="800" fill={PALETTE.ivory}>
            300
          </text>
        </g>
        <text x="576" y="300" fontFamily="Inter, sans-serif" fontSize="11.5" fill={PALETTE.sage}>
          Waiting for a spoken confirmation
        </text>
      </g>
    </SceneFrame>
  )
}

/** Scenario 4 — batches approaching expiry. */
export function ExpiryScene({ className }) {
  const uid = 'expiry'
  const batches = [
    { code: 'BR-2291', product: 'Basmati Rice 5 kg', days: 4, qty: '58' },
    { code: 'EO-1140', product: 'Edible Oil 1 L', days: 9, qty: '212' },
    { code: 'WF-0884', product: 'Wheat Flour 10 kg', days: 12, qty: '76' },
    { code: 'TP-3310', product: 'Tomato Puree 500 g', days: 15, qty: '340' },
  ]
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="A list of product batches approaching their expiry dates"
    >
      <ellipse cx="480" cy="320" rx="430" ry="290" fill={PALETTE.white} opacity="0.72" />

      {/* FMCG goods with batch labels */}
      <g transform="translate(58 352)">
        <Pallet x={0} y={196} w={300} />
        <Sack x={10} y={132} w={128} h={66} />
        <Sack x={152} y={132} w={128} h={66} tone={PALETTE.sand} />
        <Carton x={10} y={56} w={128} h={74} tone={PALETTE.offwhite} />
        <Carton x={152} y={56} w={128} h={74} />
        {/* batch label plates */}
        <rect x="24" y="72" width="100" height="42" rx="6" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.3" />
        <text x="34" y="88" fontFamily="Inter, sans-serif" fontSize="8.5" letterSpacing="0.12em" fill={PALETTE.ash}>
          BATCH / EXP
        </text>
        <text x="34" y="105" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700" fill={PALETTE.charcoal}>
          BR-2291
        </text>
        <rect x="166" y="72" width="100" height="42" rx="6" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.3" />
        <text x="176" y="88" fontFamily="Inter, sans-serif" fontSize="8.5" letterSpacing="0.12em" fill={PALETTE.ash}>
          BATCH / EXP
        </text>
        <text x="176" y="105" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700" fill={PALETTE.charcoal}>
          EO-1140
        </text>
      </g>

      {/* the spoken summary */}
      <g>
        <rect x="430" y="118" width="474" height="438" rx="20" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.5" />
        <text x="462" y="158" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.16em" fill={PALETTE.ash}>
          EXPIRING WITHIN 15 DAYS
        </text>
        <text x="462" y="188" fontFamily="Manrope, sans-serif" fontSize="20" fontWeight="700" fill={PALETTE.charcoal}>
          4 batches need attention
        </text>
        <line x1="462" y1="206" x2="872" y2="206" stroke={PALETTE.stone} strokeWidth="1.4" />
        {batches.map((b, i) => {
          const y = 230 + i * 78
          const urgent = b.days <= 7
          return (
            <g key={b.code}>
              <rect x="462" y={y} width="410" height="62" rx="12" fill={PALETTE.offwhite} />
              <rect
                x="462"
                y={y}
                width="5"
                height="62"
                rx="2.5"
                fill={urgent ? PALETTE.forest : PALETTE.sage}
              />
              <text x="486" y={y + 26} fontFamily="Manrope, sans-serif" fontSize="14.5" fontWeight="700" fill={PALETTE.charcoal}>
                {b.product}
              </text>
              <text x="486" y={y + 46} fontFamily="Inter, sans-serif" fontSize="11.5" fill={PALETTE.ash}>
                Batch {b.code} · {b.qty} units
              </text>
              <rect
                x="760"
                y={y + 16}
                width="96"
                height="30"
                rx="15"
                fill={urgent ? PALETTE.forest : PALETTE.sage}
                opacity={urgent ? 1 : 0.45}
              />
              <text
                x="808"
                y={y + 36}
                textAnchor="middle"
                fontFamily="Manrope, sans-serif"
                fontSize="12"
                fontWeight="700"
                fill={urgent ? PALETTE.ivory : PALETTE.forest}
              >
                {b.days} days
              </text>
            </g>
          )
        })}
      </g>

      <Chip x={64} y={132} w={262} h={46} title="SPOKEN QUESTION" value="What expires in 15 days?" />
    </SceneFrame>
  )
}

/** Scenario 5 — verifying a pallet against a dispatch order. */
export function DispatchScene({ className }) {
  const uid = 'dispatch'
  const lines = [
    { sku: 'Basmati Rice 5 kg', ordered: 120, counted: 120, ok: true },
    { sku: 'Edible Oil 1 L', ordered: 90, counted: 90, ok: true },
    { sku: 'Wheat Flour 10 kg', ordered: 60, counted: 48, ok: false },
  ]
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="A pallet at a loading bay being verified against a dispatch order"
    >
      <Floor y={548} />

      {/* loading bay opening */}
      <g>
        <rect x="52" y="120" width="380" height="428" rx="8" fill={PALETTE.offwhite} stroke={PALETTE.stone} strokeWidth="2.5" />
        <rect x="52" y="120" width="380" height="34" fill={PALETTE.stone} />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x="52" y={162 + i * 26} width="380" height="8" fill={PALETTE.stone} opacity="0.55" />
        ))}
        <rect x="52" y="300" width="380" height="248" fill={PALETTE.charcoal} opacity="0.1" />
        {/* truck tail */}
        <rect x="88" y="318" width="308" height="190" rx="8" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="2" />
        <rect x="104" y="334" width="130" height="158" rx="4" fill={PALETTE.sand} />
        <rect x="250" y="334" width="130" height="158" rx="4" fill={PALETTE.offwhite} stroke={PALETTE.stone} strokeWidth="1.4" />
        <text x="315" y="420" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700" letterSpacing="0.1em" fill={PALETTE.ash}>
          BAY 2
        </text>
      </g>

      {/* the pallet being checked */}
      <Shadow cx={548} cy={596} rx={110} ry={14} />
      <Pallet x={462} y={560} w={180} />
      <Carton x={472} y={500} w={78} h={60} />
      <Carton x={556} y={500} w={78} h={60} tone={PALETTE.offwhite} />
      <Sack x={472} y={440} w={78} h={58} />
      <Sack x={556} y={440} w={78} h={58} tone={PALETTE.sand} />
      <QrPlate x={492} y={514} size={30} />

      <Shadow cx={706} cy={628} rx={52} ry={10} />
      <Figure x="706" y="512" scale={0.95} glasses facing="left" />

      {/* the order check */}
      <g>
        <rect x="486" y="112" width="418" height="272" rx="18" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.5" />
        <text x="514" y="150" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.16em" fill={PALETTE.ash}>
          DISPATCH ORDER 4482
        </text>
        <text x="514" y="178" fontFamily="Manrope, sans-serif" fontSize="19" fontWeight="700" fill={PALETTE.charcoal}>
          Verify before loading
        </text>
        <line x1="514" y1="196" x2="876" y2="196" stroke={PALETTE.stone} strokeWidth="1.4" />
        {lines.map((l, i) => {
          const y = 214 + i * 50
          return (
            <g key={l.sku}>
              <circle cx="526" cy={y + 14} r="10" fill={l.ok ? PALETTE.forest : PALETTE.stone} />
              {l.ok ? (
                <path d={`M521 ${y + 14} l4 4 l7 -8`} fill="none" stroke={PALETTE.ivory} strokeWidth="2.4" strokeLinecap="round" />
              ) : (
                <path d={`M522 ${y + 10} l8 8 M530 ${y + 10} l-8 8`} stroke={PALETTE.charcoal} strokeWidth="2.4" strokeLinecap="round" />
              )}
              <text x="548" y={y + 12} fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700" fill={PALETTE.charcoal}>
                {l.sku}
              </text>
              <text x="548" y={y + 30} fontFamily="Inter, sans-serif" fontSize="11.5" fill={PALETTE.ash}>
                Ordered {l.ordered} · counted {l.counted}
              </text>
              {!l.ok && (
                <>
                  <rect x="776" y={y + 2} width="98" height="26" rx="13" fill={PALETTE.sand} stroke={PALETTE.stone} strokeWidth="1.2" />
                  <text x="825" y={y + 19} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.08em" fill={PALETTE.charcoal}>
                    SHORT BY 12
                  </text>
                </>
              )}
            </g>
          )
        })}
      </g>
      <Chip x={492} y={404} w={300} h={46} title="SPOKEN RESULT" value="Two lines match, one is short" />
    </SceneFrame>
  )
}

/** Hero slide 6 — food and FMCG stock carrying batch and expiry labels. */
export function FmcgScene({ className }) {
  const uid = 'fmcg'
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="Food and FMCG products with batch and expiry labels on a pallet"
    >
      <ellipse cx="480" cy="340" rx="430" ry="290" fill={PALETTE.white} opacity="0.68" />
      <Floor y={566} />

      <Shadow cx={480} cy={606} rx={250} ry={20} />
      <Pallet x={300} y={570} w={360} />

      {/* rice sacks */}
      <Sack x={312} y={498} w={160} h={74} />
      <Sack x={488} y={498} w={160} h={74} tone={PALETTE.sand} />
      {/* cartons */}
      <Carton x={312} y={406} w={160} h={92} tone={PALETTE.offwhite} />
      <Carton x={488} y={406} w={160} h={92} />
      {/* oil bottles on top */}
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${344 + i * 72} 318)`}>
          <rect x="0" y="22" width="44" height="66" rx="8" fill={PALETTE.sage} opacity="0.55" />
          <rect x="0" y="22" width="44" height="66" rx="8" fill="none" stroke={PALETTE.stone} strokeWidth="1.4" />
          <rect x="14" y="4" width="16" height="22" rx="4" fill={PALETTE.stone} />
          <rect x="11" y="0" width="22" height="8" rx="3" fill={PALETTE.forest} />
          <rect x="4" y="44" width="36" height="22" rx="3" fill={PALETTE.white} opacity="0.85" />
        </g>
      ))}

      {/* batch + expiry labels */}
      <g>
        <rect x="330" y="428" width="124" height="52" rx="8" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.4" />
        <text x="344" y="448" fontFamily="Inter, sans-serif" fontSize="8.5" letterSpacing="0.14em" fill={PALETTE.ash}>
          BATCH
        </text>
        <text x="344" y="468" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700" fill={PALETTE.charcoal}>
          BR-2291
        </text>
        <rect x="506" y="428" width="124" height="52" rx="8" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.4" />
        <text x="520" y="448" fontFamily="Inter, sans-serif" fontSize="8.5" letterSpacing="0.14em" fill={PALETTE.ash}>
          BEST BEFORE
        </text>
        <text x="520" y="468" fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="700" fill={PALETTE.charcoal}>
          12 / 2027
        </text>
      </g>
      <Barcode x={338} y={520} w={120} h={34} />
      <QrPlate x={556} y={514} size={44} />

      <Chip x={76} y={152} w={246} h={46} title="FOOD & FMCG" value="Batch and expiry tracked" />
      <Chip x={636} y={212} w={246} h={46} title="EVERY PALLET" value="A location on record" />
    </SceneFrame>
  )
}
