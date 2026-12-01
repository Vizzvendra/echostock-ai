import {
  Carton,
  Ceiling,
  Chip,
  Figure,
  Floor,
  PALETTE,
  Pallet,
  Sack,
  SceneFrame,
  Shadow,
} from './parts.jsx'

/** A compact block of racking used as scenery in the people scenes. */
function RackBlock({ x, y, w = 300, h = 330, levels = 3, opacity = 0.8 }) {
  const step = h / levels
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={w} height={h} fill={PALETTE.offwhite} stroke={PALETTE.stone} strokeWidth="2" />
      {Array.from({ length: levels }, (_, i) => (
        <g key={i}>
          <rect x={x} y={y + step * (i + 1) - 8} width={w} height="8" fill={PALETTE.stone} />
          <Carton x={x + 16} y={y + step * i + step - 66} w={w / 3 - 22} h={56} />
          <Sack x={x + w / 3 + 10} y={y + step * i + step - 64} w={w / 3 - 22} h={54} tone={i % 2 ? PALETTE.sand : PALETTE.offwhite} />
          <Carton
            x={x + (2 * w) / 3 + 6}
            y={y + step * i + step - 66}
            w={w / 3 - 22}
            h={56}
            tone={i % 2 ? PALETTE.offwhite : PALETTE.sand}
          />
        </g>
      ))}
    </g>
  )
}

/**
 * Hero slide 2 and the AI-solution product card — a warehouse manager wearing
 * the Dash Echo glasses on a modern warehouse floor.
 */
export function WorkerWithGlassesScene({ className, caption = true }) {
  const uid = 'worker-glasses'
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="A warehouse manager wearing Dash Echo Smart Glasses on the warehouse floor"
      defs={
        <radialGradient id={`${uid}-focus`} cx="0.5" cy="0.45" r="0.55">
          <stop offset="0%" stopColor={PALETTE.white} stopOpacity="0.95" />
          <stop offset="100%" stopColor={PALETTE.white} stopOpacity="0" />
        </radialGradient>
      }
    >
      <Ceiling uid={uid} />
      <Floor y={556} />

      <RackBlock x={28} y={176} w={300} h={376} levels={4} opacity={0.65} />
      <RackBlock x={656} y={210} w={286} h={342} levels={3} opacity={0.55} />

      <ellipse cx="480" cy="360" rx="300" ry="250" fill={`url(#${uid}-focus)`} />

      <Pallet x={660} y={568} w={200} />
      <Carton x={672} y={512} w={82} h={56} />
      <Sack x={764} y={512} w={82} h={56} />

      {/* the manager, scaled up as the subject of the frame */}
      <Shadow cx={452} cy={648} rx={96} ry={16} opacity={0.18} />
      <Figure x="452" y="438" scale={1.75} glasses facing="right" />

      {/* glasses detail call-out */}
      <g>
        <circle cx="452" cy="438" r="92" fill="none" stroke={PALETTE.sageDeep} strokeWidth="2" opacity="0.45" />
        <line x1="528" y1="384" x2="636" y2="300" stroke={PALETTE.sageDeep} strokeWidth="2" opacity="0.5" />
        <rect x="636" y="252" width="268" height="96" rx="16" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.5" />
        <text x="660" y="284" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.16em" fill={PALETTE.ash}>
          DASH ECHO
        </text>
        <text x="660" y="310" fontFamily="Manrope, sans-serif" fontSize="17" fontWeight="700" fill={PALETTE.charcoal}>
          Worn, not carried
        </text>
        <text x="660" y="331" fontFamily="Inter, sans-serif" fontSize="11.5" fill={PALETTE.ash}>
          Mics, camera and open-ear audio
        </text>
      </g>

      {caption && (
        <Chip x={64} y={118} w={262} h={46} title="HANDS-FREE" value="Both hands stay on the work" />
      )}
    </SceneFrame>
  )
}

/** Customer profile 1 — the warehouse owner, looking at the whole operation. */
export function OwnerScene({ className }) {
  const uid = 'owner'
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="A warehouse owner reviewing stock performance from a mezzanine overlooking the floor"
    >
      <Ceiling uid={uid} />

      {/* the floor below, seen from the mezzanine */}
      <g opacity="0.85">
        <rect x="0" y="330" width="960" height="390" fill={PALETTE.sand} opacity="0.5" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} opacity={0.5 - i * 0.07}>
            <rect x={-40 + i * 250} y={336 + i * 16} width="210" height="70" rx="4" fill={PALETTE.offwhite} stroke={PALETTE.stone} strokeWidth="1.6" />
            <rect x={-28 + i * 250} y={348 + i * 16} width="56" height="46" rx="3" fill={PALETTE.sand} />
            <rect x={36 + i * 250} y={348 + i * 16} width="56" height="46" rx="3" fill={PALETTE.stone} opacity="0.7" />
            <rect x={100 + i * 250} y={348 + i * 16} width="56" height="46" rx="3" fill={PALETTE.sand} />
          </g>
        ))}
        <rect x="620" y="470" width="300" height="120" rx="6" fill={PALETTE.offwhite} stroke={PALETTE.stone} strokeWidth="1.8" opacity="0.8" />
      </g>

      {/* mezzanine rail and the owner */}
      <g>
        <rect x="0" y="560" width="960" height="12" fill={PALETTE.stone} />
        <rect x="0" y="572" width="960" height="148" fill={PALETTE.offwhite} />
        {[80, 240, 400, 560, 720, 880].map((x) => (
          <rect key={x} x={x} y="572" width="8" height="90" fill={PALETTE.stone} opacity="0.7" />
        ))}
      </g>

      <Shadow cx={300} cy={700} rx={66} ry={11} />
      <Figure x="300" y="572" scale={1.25} vest={false} facing="right" />

      {/* performance panel */}
      <g>
        <rect x="528" y="128" width="376" height="266" rx="18" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.5" />
        <text x="556" y="166" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.16em" fill={PALETTE.ash}>
          OPERATION AT A GLANCE
        </text>
        <text x="556" y="194" fontFamily="Manrope, sans-serif" fontSize="19" fontWeight="700" fill={PALETTE.charcoal}>
          What is actually on the floor
        </text>
        {/* bar chart in palette only */}
        {[0.42, 0.68, 0.55, 0.82, 0.6, 0.9].map((v, i) => (
          <g key={i}>
            <rect x={558 + i * 56} y={360 - v * 120} width="34" height={v * 120} rx="5" fill={i === 5 ? PALETTE.forest : PALETTE.sage} opacity={i === 5 ? 1 : 0.55} />
          </g>
        ))}
        <line x1="556" y1="362" x2="880" y2="362" stroke={PALETTE.stone} strokeWidth="1.4" />
        <text x="556" y="382" fontFamily="Inter, sans-serif" fontSize="10.5" fill={PALETTE.ash}>
          Stock levels by category
        </text>
      </g>

      <Chip x={64} y={160} w={254} h={46} title="VISIBILITY" value="Records worth trusting" />
    </SceneFrame>
  )
}

/** Customer profile 2 — the inventory manager, owner of record accuracy. */
export function ManagerScene({ className }) {
  const uid = 'manager'
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="An inventory manager checking locations, batches and counts against the racking"
    >
      <Floor y={556} />
      <RackBlock x={40} y={150} w={340} h={400} levels={4} opacity={0.8} />

      {/* location register */}
      <g>
        <rect x="436" y="124" width="470" height="330" rx="18" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.5" />
        <text x="466" y="162" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.16em" fill={PALETTE.ash}>
          LOCATION REGISTER
        </text>
        <text x="466" y="190" fontFamily="Manrope, sans-serif" fontSize="19" fontWeight="700" fill={PALETTE.charcoal}>
          Every SKU has a position
        </text>
        <line x1="466" y1="208" x2="876" y2="208" stroke={PALETTE.stone} strokeWidth="1.4" />
        {[
          { sku: 'Basmati Rice 5 kg', loc: 'R3 / B / B4', qty: '250' },
          { sku: 'Edible Oil 1 L', loc: 'R1 / C / C2', qty: '212' },
          { sku: 'Wheat Flour 10 kg', loc: 'R4 / A / A3', qty: '76' },
          { sku: 'Tomato Puree 500 g', loc: 'R2 / D / D1', qty: '340' },
        ].map((row, i) => {
          const y = 230 + i * 54
          return (
            <g key={row.sku}>
              <text x="466" y={y + 20} fontFamily="Manrope, sans-serif" fontSize="14" fontWeight="600" fill={PALETTE.charcoal}>
                {row.sku}
              </text>
              <rect x="690" y={y + 2} width="104" height="26" rx="13" fill={i === 0 ? PALETTE.forest : PALETTE.sage} opacity={i === 0 ? 1 : 0.4} />
              <text
                x="742"
                y={y + 20}
                textAnchor="middle"
                fontFamily="Manrope, sans-serif"
                fontSize="11.5"
                fontWeight="700"
                fill={i === 0 ? PALETTE.ivory : PALETTE.forest}
              >
                {row.loc}
              </text>
              <text x="814" y={y + 20} fontFamily="Inter, sans-serif" fontSize="12.5" fill={PALETTE.ash}>
                {row.qty} units
              </text>
            </g>
          )
        })}
      </g>

      <Shadow cx={468} cy={636} rx={56} ry={10} />
      <Figure x="468" y="516" scale={1.02} glasses vest={false} facing="left" />

      <Chip x={566} y={492} w={300} h={46} title="BATCH AND EXPIRY" value="One question, spoken answer" />
      <Chip x={56} y={598} w={274} h={46} title="UPDATED" value="At the rack, not at a desk" />
    </SceneFrame>
  )
}

/** Customer profile 3 — the picking team, mid-pick. */
export function PickerScene({ className }) {
  const uid = 'picker'
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="A picking team member collecting stock onto a trolley in a warehouse aisle"
    >
      <Ceiling uid={uid} />
      <Floor y={548} />

      <RackBlock x={20} y={168} w={320} h={380} levels={4} opacity={0.75} />
      <RackBlock x={620} y={168} w={320} h={380} levels={4} opacity={0.6} />

      {/* picking trolley */}
      <g>
        <Shadow cx={420} cy={640} rx={96} ry={13} />
        <rect x="330" y="536" width="190" height="10" rx="4" fill={PALETTE.ash} opacity="0.6" />
        <rect x="330" y="596" width="190" height="10" rx="4" fill={PALETTE.ash} opacity="0.6" />
        <rect x="336" y="430" width="8" height="170" fill={PALETTE.ash} opacity="0.55" />
        <rect x="508" y="470" width="8" height="130" fill={PALETTE.ash} opacity="0.55" />
        <Carton x={348} y={486} w={76} h={50} />
        <Carton x={432} y={486} w={76} h={50} tone={PALETTE.offwhite} />
        <Sack x={348} y={548} w={76} h={48} />
        <Carton x={432} y={548} w={76} h={48} />
        <circle cx="362" cy="620" r="16" fill={PALETTE.charcoal} opacity="0.8" />
        <circle cx="362" cy="620" r="6" fill={PALETTE.stone} />
        <circle cx="492" cy="620" r="16" fill={PALETTE.charcoal} opacity="0.8" />
        <circle cx="492" cy="620" r="6" fill={PALETTE.stone} />
      </g>

      <Shadow cx={588} cy={634} rx={54} ry={10} />
      <Figure x="588" y="512" scale={1.0} glasses facing="left" />

      {/* next pick instruction */}
      <g>
        <rect x="372" y="124" width="420" height="140" rx="18" fill={PALETTE.forest} />
        <text x="400" y="160" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.16em" fill={PALETTE.sage}>
          NEXT PICK
        </text>
        <text x="400" y="190" fontFamily="Manrope, sans-serif" fontSize="20" fontWeight="700" fill={PALETTE.ivory}>
          Basmati Rice, 5 kg
        </text>
        {[
          { k: 'ROW', v: '3' },
          { k: 'COL', v: 'B' },
          { k: 'RACK', v: 'B4' },
          { k: 'QTY', v: '12' },
        ].map((cell, i) => (
          <g key={cell.k}>
            <rect x={400 + i * 92} y="206" width="78" height="42" rx="10" fill={PALETTE.ivory} opacity="0.14" />
            <text x={439 + i * 92} y="222" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="8.5" letterSpacing="0.14em" fill={PALETTE.sage}>
              {cell.k}
            </text>
            <text x={439 + i * 92} y="241" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="16" fontWeight="800" fill={PALETTE.ivory}>
              {cell.v}
            </text>
          </g>
        ))}
      </g>
    </SceneFrame>
  )
}
