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
  RackLabel,
  Sack,
  SceneFrame,
  Shadow,
} from './parts.jsx'

const COLUMNS = ['A', 'B', 'C', 'D']
const BAY_X = [80, 280, 480, 680]
const BAY_W = 200
const LEVEL_Y = [180, 272, 364, 456]
const LEVEL_H = 84

/** Racking uprights, beams and the stock sitting on them. */
function Racking({ highlightColumn = 1, highlightLevel = 0 }) {
  return (
    <g>
      {/* back wall tint */}
      <rect x="70" y="150" width="820" height="400" fill={PALETTE.offwhite} opacity="0.7" />

      {/* beams */}
      {[...LEVEL_Y, 540].map((y) => (
        <rect key={y} x="70" y={y - 8} width="820" height="10" rx="2" fill={PALETTE.stone} />
      ))}

      {/* uprights */}
      {[70, 270, 470, 670, 870].map((x) => (
        <g key={x}>
          <rect x={x} y="150" width="20" height="400" fill={PALETTE.ash} opacity="0.55" />
          <rect x={x} y="150" width="7" height="400" fill={PALETTE.stone} />
        </g>
      ))}

      {/* stock per bay / level */}
      {BAY_X.map((bx, ci) =>
        LEVEL_Y.map((ly, li) => {
          const isTarget = ci === highlightColumn && li === highlightLevel
          const slotY = ly + LEVEL_H - 60
          const seed = (ci * 4 + li) % 5
          return (
            <g key={`${ci}-${li}`} opacity={isTarget ? 1 : 0.9}>
              {isTarget && (
                <rect
                  x={bx + 4}
                  y={ly - 4}
                  width={BAY_W - 8}
                  height={LEVEL_H}
                  rx="6"
                  fill={PALETTE.sage}
                  opacity="0.42"
                />
              )}
              {seed === 0 && (
                <>
                  <Sack x={bx + 18} y={slotY - 4} w={78} h={56} />
                  <Sack x={bx + 104} y={slotY - 4} w={78} h={56} />
                </>
              )}
              {seed === 1 && (
                <>
                  <Carton x={bx + 16} y={slotY} w={80} h={58} />
                  <Carton x={bx + 104} y={slotY} w={80} h={58} tone={PALETTE.offwhite} />
                </>
              )}
              {seed === 2 && (
                <>
                  <Carton x={bx + 14} y={slotY + 8} w={56} h={50} />
                  <Carton x={bx + 76} y={slotY + 8} w={56} h={50} tone={PALETTE.offwhite} />
                  <Carton x={bx + 138} y={slotY + 8} w={48} h={50} />
                </>
              )}
              {seed === 3 && (
                <>
                  <Sack x={bx + 22} y={slotY - 2} w={70} h={54} tone={PALETTE.sand} />
                  <Carton x={bx + 102} y={slotY + 4} w={80} h={52} tone={PALETTE.offwhite} />
                </>
              )}
              {seed === 4 && (
                <>
                  <Carton x={bx + 20} y={slotY - 2} w={74} h={60} tone={PALETTE.offwhite} />
                  <Sack x={bx + 104} y={slotY} w={74} h={54} />
                </>
              )}
            </g>
          )
        })
      )}
    </g>
  )
}

/**
 * Scenario 1 / hero slide 5 — racking with Row 3, Column B, Rack B4 called out.
 * This is the single most important illustration on the site.
 */
export function RackScene({ className }) {
  const uid = 'rack'
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="Warehouse racking with the stored position Row 3, Column B, Rack B4 highlighted"
      defs={
        <radialGradient id={`${uid}-spot`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={PALETTE.sage} stopOpacity="0.55" />
          <stop offset="100%" stopColor={PALETTE.sage} stopOpacity="0" />
        </radialGradient>
      }
    >
      <Ceiling uid={uid} />
      <Floor y={550} />

      {/* aisle sign hanging from the ceiling */}
      <g>
        <line x1="300" y1="86" x2="300" y2="104" stroke={PALETTE.ash} strokeWidth="3" />
        <line x1="420" y1="86" x2="420" y2="104" stroke={PALETTE.ash} strokeWidth="3" />
        <rect x="252" y="104" width="216" height="40" rx="8" fill={PALETTE.forest} />
        <text
          x="360"
          y="131"
          textAnchor="middle"
          fontFamily="Manrope, sans-serif"
          fontSize="20"
          fontWeight="800"
          letterSpacing="0.14em"
          fill={PALETTE.ivory}
        >
          ROW 3
        </text>
      </g>

      <ellipse cx="380" cy="222" rx="260" ry="150" fill={`url(#${uid}-spot)`} />
      <Racking highlightColumn={1} highlightLevel={0} />

      {/* bay labels */}
      {BAY_X.map((bx, i) => (
        <g key={bx}>
          <RackLabel
            x={bx + BAY_W / 2 - 42}
            y="558"
            w="84"
            text={`COL ${COLUMNS[i]}`}
            active={i === 1}
          />
        </g>
      ))}

      {/* rack position plates down column B */}
      {LEVEL_Y.map((ly, i) => (
        <RackLabel
          key={ly}
          x="236"
          y={ly + 24}
          w="38"
          text={`B${4 - i}`}
          active={i === 0}
        />
      ))}

      {/* QR plate on the located bay for position verification */}
      <QrPlate x="300" y="186" size={30} />
      <text
        x="340"
        y="200"
        fontFamily="Inter, sans-serif"
        fontSize="10"
        fontWeight="600"
        letterSpacing="0.12em"
        fill={PALETTE.forest}
      >
        SCAN TO VERIFY
      </text>

      {/* answer chip */}
      <g>
        <rect x="512" y="172" width="332" height="108" rx="18" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.5" />
        <text x="536" y="202" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.16em" fill={PALETTE.ash}>
          LOCATED
        </text>
        <text x="536" y="228" fontFamily="Manrope, sans-serif" fontSize="19" fontWeight="700" fill={PALETTE.charcoal}>
          Basmati Rice, 5 kg
        </text>
        <rect x="536" y="240" width="130" height="26" rx="13" fill={PALETTE.sage} opacity="0.45" />
        <text x="601" y="257" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700" fill={PALETTE.forest}>
          R3 / B / B4
        </text>
        <rect x="676" y="240" width="140" height="26" rx="13" fill={PALETTE.forest} />
        <text x="746" y="257" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="12" fontWeight="700" fill={PALETTE.ivory}>
          250 units
        </text>
      </g>

      <Shadow cx="620" cy="618" rx={66} ry={11} />
      <Figure x="620" y="486" scale={1.05} glasses pointing facing="left" />

      <Pallet x="760" y="586" w={150} />
      <Carton x="774" y="534" w={60} h={52} />
      <Carton x="840" y="534" w={60} h={52} tone={PALETTE.offwhite} />
    </SceneFrame>
  )
}

/** Problem 1 — a picker walking the aisle without an exact position. */
export function SearchingScene({ className }) {
  const uid = 'searching'
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="A warehouse worker searching along a long aisle of racking"
      defs={
        <linearGradient id={`${uid}-depth`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={PALETTE.charcoal} stopOpacity="0.1" />
          <stop offset="100%" stopColor={PALETTE.charcoal} stopOpacity="0" />
        </linearGradient>
      }
    >
      <Ceiling uid={uid} />
      <Floor y={540} />

      {/* receding racking, left and right */}
      {[0, 1, 2, 3, 4].map((i) => {
        const scale = 1 - i * 0.16
        const h = 380 * scale
        const w = 120 * scale
        const y = 520 - h
        return (
          <g key={`l-${i}`} opacity={1 - i * 0.12}>
            <rect x={20 + i * 112} y={y} width={w} height={h} fill={PALETTE.offwhite} stroke={PALETTE.stone} strokeWidth="2" />
            {[0.2, 0.45, 0.7].map((t) => (
              <rect key={t} x={20 + i * 112} y={y + h * t} width={w} height="6" fill={PALETTE.stone} />
            ))}
            {[0.26, 0.51, 0.76].map((t) => (
              <rect
                key={`c${t}`}
                x={24 + i * 112}
                y={y + h * t}
                width={w - 8}
                height={h * 0.16}
                rx="3"
                fill={PALETTE.sand}
                opacity="0.9"
              />
            ))}
          </g>
        )
      })}
      {[0, 1, 2, 3, 4].map((i) => {
        const scale = 1 - i * 0.16
        const h = 380 * scale
        const w = 120 * scale
        const y = 520 - h
        return (
          <g key={`r-${i}`} opacity={1 - i * 0.12}>
            <rect x={940 - w - i * 112} y={y} width={w} height={h} fill={PALETTE.offwhite} stroke={PALETTE.stone} strokeWidth="2" />
            {[0.2, 0.45, 0.7].map((t) => (
              <rect key={t} x={940 - w - i * 112} y={y + h * t} width={w} height="6" fill={PALETTE.stone} />
            ))}
            {[0.26, 0.51, 0.76].map((t) => (
              <rect
                key={`c${t}`}
                x={944 - w - i * 112}
                y={y + h * t}
                width={w - 8}
                height={h * 0.16}
                rx="3"
                fill={PALETTE.sand}
                opacity="0.9"
              />
            ))}
          </g>
        )
      })}

      {/* wandering search path */}
      <path
        d="M470 700 C 420 650, 540 610, 470 566 C 410 528, 520 506, 476 480"
        fill="none"
        stroke={PALETTE.sageDeep}
        strokeWidth="3"
        strokeDasharray="10 9"
        strokeLinecap="round"
        opacity="0.8"
      />
      <circle cx="476" cy="478" r="6" fill={PALETTE.forest} />

      <Shadow cx="478" cy="596" rx={48} ry={9} />
      <Figure x="478" y="486" scale={0.86} glasses={false} facing="right" />

      <Chip x="590" y="150" w={238} h={46} title="SHELF LABELS READ" value="Still not the right bay" />
      <Chip x="132" y="212" w={226} h={46} title="TIME ON THIS PICK" value="Minutes, not seconds" />
      <rect width="960" height="720" fill={`url(#${uid}-depth)`} />
    </SceneFrame>
  )
}

/** Problem 2 — the carton goes down so the count can be typed. */
export function ManualUpdateScene({ className }) {
  const uid = 'manual'
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="A worker setting a carton down to type a stock count into a terminal"
    >
      <Ceiling uid={uid} />
      <Floor y={548} />

      {/* racking backdrop */}
      <g opacity="0.75">
        <rect x="40" y="170" width="380" height="378" fill={PALETTE.offwhite} stroke={PALETTE.stone} strokeWidth="2" />
        {[250, 334, 418, 502].map((y) => (
          <rect key={y} x="40" y={y} width="380" height="8" fill={PALETTE.stone} />
        ))}
        <Carton x="62" y="196" w={78} h={54} />
        <Sack x="156" y="196" w={74} h={54} />
        <Carton x="248" y="196" w={78} h={54} tone={PALETTE.offwhite} />
        <Carton x="62" y="280" w={78} h={54} tone={PALETTE.offwhite} />
        <Sack x="156" y="280" w={74} h={54} tone={PALETTE.sand} />
        <Carton x="248" y="280" w={78} h={54} />
        <Sack x="62" y="364" w={74} h={54} />
        <Carton x="156" y="364" w={78} h={54} />
        <Carton x="248" y="364" w={78} h={54} tone={PALETTE.offwhite} />
      </g>

      {/* the carton, now on the floor */}
      <Shadow cx="470" cy="556" rx={70} ry={12} />
      <Carton x={418} y={486} w={104} h={68} />

      {/* wall terminal */}
      <g>
        <rect x="690" y="226" width="206" height="150" rx="10" fill={PALETTE.charcoal} />
        <rect x="702" y="238" width="182" height="118" rx="6" fill={PALETTE.forestSoft} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x="716" y={256 + i * 24} width={150 - i * 26} height="9" rx="4.5" fill={PALETTE.sage} opacity={0.75 - i * 0.12} />
        ))}
        <rect x="770" y="376" width="46" height="112" fill={PALETTE.stone} />
        <rect x="736" y="488" width="114" height="12" rx="6" fill={PALETTE.ash} opacity="0.6" />
      </g>

      {/* interruption arrow between the work and the screen */}
      <path
        d="M520 470 C 600 430, 640 400, 684 356"
        fill="none"
        stroke={PALETTE.sageDeep}
        strokeWidth="3"
        strokeDasharray="9 8"
        strokeLinecap="round"
      />
      <path d="M684 356 l-16 4 l10 11 Z" fill={PALETTE.sageDeep} transform="rotate(14 684 356)" />

      <Shadow cx="572" cy="612" rx={52} ry={10} />
      <Figure x="572" y="500" scale={0.92} facing="right" />

      <Chip x="60" y="112" w={252} h={46} title="EVERY RECEIPT" value="Put down, walk, type, return" />
      <Chip x="640" y="548" w={240} h={46} title="WORKFLOW" value="Broken several times an hour" />
    </SceneFrame>
  )
}

/** Problem 3 — records that no longer match the floor. */
export function AccuracyScene({ className }) {
  const uid = 'accuracy'
  const rows = [
    { label: 'A2', recorded: '120', counted: '96', ok: false },
    { label: 'B1', recorded: '340', counted: '340', ok: true },
    { label: 'B4', recorded: '250', counted: '250', ok: true },
    { label: 'C3', recorded: '80', counted: '0', ok: false },
  ]
  return (
    <SceneFrame
      uid={uid}
      className={className}
      label="Inventory records that do not match the stock counted on the shelves"
    >
      <Floor y={560} />

      {/* shelving with one empty slot */}
      <g>
        <rect x="52" y="150" width="400" height="410" fill={PALETTE.offwhite} stroke={PALETTE.stone} strokeWidth="2" />
        {[246, 342, 438, 534].map((y) => (
          <rect key={y} x="52" y={y} width="400" height="9" rx="2" fill={PALETTE.stone} />
        ))}
        <Sack x="76" y="190" w={78} h={56} />
        <Carton x="172" y="190" w={80} h={56} tone={PALETTE.offwhite} />
        <Carton x="270" y="190" w={80} h={56} />
        <Sack x="368" y="190" w={70} h={56} tone={PALETTE.sand} />

        <Carton x="76" y="286" w={80} h={56} />
        {/* empty slot, outlined */}
        <rect x="172" y="286" width="80" height="56" rx="4" fill="none" stroke={PALETTE.ash} strokeWidth="2" strokeDasharray="7 6" opacity="0.7" />
        <Carton x="270" y="286" w={80} h={56} tone={PALETTE.offwhite} />
        <Sack x="368" y="286" w={70} h={56} />

        <Sack x="76" y="382" w={74} h={56} />
        <Carton x="172" y="382" w={80} h={56} />
        <Carton x="270" y="382" w={80} h={56} tone={PALETTE.offwhite} />
        <Carton x="368" y="382" w={70} h={56} />

        <Carton x="76" y="478" w={80} h={56} tone={PALETTE.offwhite} />
        <Sack x="172" y="478" w={74} h={56} />
        <Carton x="270" y="478" w={80} h={56} />
        <Sack x="368" y="478" w={70} h={56} tone={PALETTE.sand} />
      </g>

      {/* reconciliation sheet */}
      <g>
        <rect x="520" y="156" width="392" height="330" rx="16" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.5" />
        <text x="548" y="196" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.16em" fill={PALETTE.ash}>
          STOCK CHECK
        </text>
        <text x="548" y="222" fontFamily="Manrope, sans-serif" fontSize="18" fontWeight="700" fill={PALETTE.charcoal}>
          Recorded vs counted
        </text>
        <line x1="548" y1="238" x2="884" y2="238" stroke={PALETTE.stone} strokeWidth="1.4" />
        {rows.map((row, i) => {
          const y = 266 + i * 52
          return (
            <g key={row.label}>
              <rect x="548" y={y} width="48" height="30" rx="6" fill={PALETTE.sand} />
              <text x="572" y={y + 20} textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="700" fill={PALETTE.charcoal}>
                {row.label}
              </text>
              <text x="620" y={y + 20} fontFamily="Inter, sans-serif" fontSize="13" fill={PALETTE.ash}>
                {row.recorded}
              </text>
              <text x="684" y={y + 20} fontFamily="Inter, sans-serif" fontSize="13" fill={PALETTE.ash}>
                →
              </text>
              <text
                x="716"
                y={y + 20}
                fontFamily="Manrope, sans-serif"
                fontSize="14"
                fontWeight="700"
                fill={row.ok ? PALETTE.forest : PALETTE.charcoal}
              >
                {row.counted}
              </text>
              <rect
                x="800"
                y={y + 2}
                width="84"
                height="26"
                rx="13"
                fill={row.ok ? PALETTE.sage : PALETTE.stone}
                opacity={row.ok ? 0.5 : 0.9}
              />
              <text
                x="842"
                y={y + 19}
                textAnchor="middle"
                fontFamily="Inter, sans-serif"
                fontSize="10"
                fontWeight="600"
                letterSpacing="0.1em"
                fill={row.ok ? PALETTE.forest : PALETTE.charcoal}
              >
                {row.ok ? 'MATCH' : 'VARIANCE'}
              </text>
            </g>
          )
        })}
      </g>

      {/* expiry tag nobody read */}
      <g>
        <rect x="560" y="516" width="300" height="86" rx="14" fill={PALETTE.sand} stroke={PALETTE.stone} strokeWidth="1.5" />
        <rect x="582" y="538" width="42" height="42" rx="8" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.3" />
        <text x="603" y="566" textAnchor="middle" fontFamily="Manrope, sans-serif" fontSize="16" fontWeight="800" fill={PALETTE.charcoal}>
          15
        </text>
        <text x="640" y="552" fontFamily="Inter, sans-serif" fontSize="10" fontWeight="600" letterSpacing="0.14em" fill={PALETTE.ash}>
          BATCH EXPIRY
        </text>
        <text x="640" y="574" fontFamily="Manrope, sans-serif" fontSize="15" fontWeight="700" fill={PALETTE.charcoal}>
          Noticed too late
        </text>
      </g>
      <Barcode x="120" y="610" w={150} h={42} />
    </SceneFrame>
  )
}
