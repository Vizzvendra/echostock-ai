/**
 * Shared building blocks for the EchoStock AI scene illustrations.
 *
 * Every scene is a self-contained SVG drawn from the brand palette, so the
 * site ships with no external image requests, no broken links and no
 * placeholder art. Each scene fills its container the way a photograph would
 * (preserveAspectRatio="xMidYMid slice").
 */

export const PALETTE = {
  ivory: '#FAF9F6',
  offwhite: '#F5F3EE',
  sand: '#EAE5DA',
  stone: '#D8D2C7',
  sage: '#A8B5A0',
  sageDeep: '#8FA086',
  forest: '#354B40',
  forestSoft: '#445D51',
  charcoal: '#292D2A',
  ash: '#777B75',
  white: '#FFFFFF',
}

/** Outer frame: sized viewBox, warm wash, soft vignette and a fine grain. */
export function SceneFrame({ uid, defs, children, className, viewBox = '0 0 960 720', label }) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={label}
    >
      <defs>
        <linearGradient id={`${uid}-wash`} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor={PALETTE.white} />
          <stop offset="48%" stopColor={PALETTE.offwhite} />
          <stop offset="100%" stopColor={PALETTE.sand} />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="0.5" cy="0.22" r="0.8">
          <stop offset="0%" stopColor={PALETTE.white} stopOpacity="0.9" />
          <stop offset="100%" stopColor={PALETTE.white} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-vignette`} x1="0" y1="0.55" x2="0" y2="1">
          <stop offset="0%" stopColor={PALETTE.charcoal} stopOpacity="0" />
          <stop offset="100%" stopColor={PALETTE.charcoal} stopOpacity="0.1" />
        </linearGradient>
        <pattern id={`${uid}-grain`} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.5" fill={PALETTE.charcoal} opacity="0.05" />
        </pattern>
        {defs}
      </defs>

      <rect width="960" height="720" fill={`url(#${uid}-wash)`} />
      <rect width="960" height="720" fill={`url(#${uid}-glow)`} />
      {children}
      <rect width="960" height="720" fill={`url(#${uid}-vignette)`} />
      <rect width="960" height="720" fill={`url(#${uid}-grain)`} />
    </svg>
  )
}

/** Ground plane with a receding aisle floor. */
export function Floor({ y = 560, tone = PALETTE.stone }) {
  return (
    <g>
      <rect x="0" y={y} width="960" height={720 - y} fill={tone} opacity="0.55" />
      <rect x="0" y={y} width="960" height="3" fill={PALETTE.ash} opacity="0.18" />
      <path d={`M0 720 L300 ${y} L660 ${y} L960 720 Z`} fill={PALETTE.sand} opacity="0.75" />
      {[0.25, 0.5, 0.75].map((t) => (
        <line
          key={t}
          x1={300 + 360 * t}
          y1={y}
          x2={t * 960}
          y2="720"
          stroke={PALETTE.stone}
          strokeWidth="2"
          opacity="0.45"
        />
      ))}
    </g>
  )
}

/** A soft contact shadow, used under figures and pallets. */
export function Shadow({ cx, cy, rx = 60, ry = 10, opacity = 0.16 }) {
  ;[cx, cy, rx, ry] = num(cx, cy, rx, ry)
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={PALETTE.charcoal} opacity={opacity} />
}

/**
 * Coordinate props are used in arithmetic throughout this module, so every
 * geometric helper coerces them first. That way a scene can pass `x="80"` or
 * `x={80}` without silently producing string concatenation.
 */
function num(...values) {
  return values.map(Number)
}

/** Stacked carton with optional label lines. */
export function Carton({ x, y, w = 72, h = 54, tone = PALETTE.sand, label = true, tape = true }) {
  ;[x, y, w, h] = num(x, y, w, h)
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="4" fill={tone} />
      <rect x={x} y={y} width={w} height={h} rx="4" fill="none" stroke={PALETTE.ash} strokeWidth="1.4" opacity="0.4" />
      {tape && (
        <rect x={x + w / 2 - 4} y={y} width="8" height={h} fill={PALETTE.stone} opacity="0.85" />
      )}
      {label && (
        <g opacity="0.75">
          <rect x={x + 8} y={y + 9} width={w - 16} height="4" rx="2" fill={PALETTE.ash} opacity="0.45" />
          <rect x={x + 8} y={y + 18} width={(w - 16) * 0.6} height="3" rx="1.5" fill={PALETTE.ash} opacity="0.3" />
        </g>
      )}
    </g>
  )
}

/** Sack of rice / grain — the FMCG hero product. */
export function Sack({ x, y, w = 74, h = 58, tone = PALETTE.offwhite }) {
  ;[x, y, w, h] = num(x, y, w, h)
  return (
    <g>
      <path
        d={`M${x} ${y + 10} q${w / 2} -14 ${w} 0 l0 ${h - 10} q${-w / 2} 10 ${-w} 0 Z`}
        fill={tone}
        stroke={PALETTE.stone}
        strokeWidth="1.5"
      />
      <path
        d={`M${x + 8} ${y + 24} q${w / 2 - 8} -8 ${w - 16} 0`}
        fill="none"
        stroke={PALETTE.sageDeep}
        strokeWidth="3"
        opacity="0.7"
      />
      <rect x={x + 14} y={y + 32} width={w - 28} height="5" rx="2.5" fill={PALETTE.ash} opacity="0.35" />
    </g>
  )
}

/** Pallet beneath a stack. */
export function Pallet({ x, y, w = 150 }) {
  ;[x, y, w] = num(x, y, w)
  return (
    <g fill={PALETTE.stone}>
      <rect x={x} y={y} width={w} height="8" rx="2" />
      <rect x={x} y={y + 12} width={w} height="8" rx="2" opacity="0.8" />
      <rect x={x + 6} y={y} width="10" height="20" opacity="0.6" />
      <rect x={x + w / 2 - 5} y={y} width="10" height="20" opacity="0.6" />
      <rect x={x + w - 16} y={y} width="10" height="20" opacity="0.6" />
    </g>
  )
}

/**
 * Simplified warehouse worker. `glasses` adds the Dash Echo silhouette,
 * `vest` paints the hi-vis layer in muted sage rather than safety orange.
 */
export function Figure({
  x,
  y,
  scale = 1,
  glasses = false,
  vest = true,
  facing = 'right',
  carrying = false,
  pointing = false,
}) {
  const flip = facing === 'left' ? -1 : 1
  return (
    <g transform={`translate(${x} ${y}) scale(${flip * scale} ${scale})`}>
      {/* legs */}
      <path
        d="M-13 76 l-3 58 q0 6 7 6 q6 0 7-6 l4-40 l4 40 q1 6 7 6 q7 0 7-6 l-3-58 Z"
        fill={PALETTE.charcoal}
      />
      {/* torso */}
      <path
        d="M-20 18 q20-8 40 0 l4 60 q-24 8 -48 0 Z"
        fill={vest ? PALETTE.sage : PALETTE.forest}
      />
      {vest && (
        <>
          <path d="M-20 18 q20-8 40 0 l1 14 q-21-7 -42 0 Z" fill={PALETTE.sageDeep} opacity="0.55" />
          <rect x="-7" y="34" width="14" height="38" fill={PALETTE.ivory} opacity="0.55" rx="2" />
        </>
      )}
      {/* arms */}
      {carrying ? (
        <>
          <path d="M-20 26 q-16 14 -10 34 l22 2 l-2-12 q-10-10 0-22 Z" fill={PALETTE.forest} />
          <path d="M20 26 q16 14 10 34 l-22 2 l2-12 q10-10 0-22 Z" fill={PALETTE.forest} />
          <g>
            <rect x="-30" y="48" width="60" height="42" rx="4" fill={PALETTE.sand} />
            <rect x="-30" y="48" width="60" height="42" rx="4" fill="none" stroke={PALETTE.ash} strokeWidth="1.4" opacity="0.4" />
            <rect x="-4" y="48" width="8" height="42" fill={PALETTE.stone} />
          </g>
        </>
      ) : pointing ? (
        <>
          <path d="M-20 26 q-14 18 -8 40 l10 2 q-4-24 6-38 Z" fill={PALETTE.forest} />
          <path d="M18 26 q26 -6 42 -16 l6 10 q-18 14 -44 22 Z" fill={PALETTE.forest} />
          <circle cx="66" cy="22" r="7" fill={PALETTE.forest} />
        </>
      ) : (
        <>
          <path d="M-20 26 q-14 18 -8 42 l10 2 q-4-26 6-40 Z" fill={PALETTE.forest} />
          <path d="M20 26 q14 18 8 42 l-10 2 q4-26 -6-40 Z" fill={PALETTE.forest} />
        </>
      )}
      {/* head */}
      <circle cx="0" cy="0" r="18" fill={PALETTE.stone} />
      <path d="M-18 -4 q4-20 18-20 q14 0 18 20 q-18 6 -36 0 Z" fill={PALETTE.charcoal} opacity="0.85" />
      {glasses && (
        <g>
          <rect x="-19" y="-5" width="38" height="11" rx="5.5" fill={PALETTE.charcoal} />
          <rect x="-16" y="-3" width="13" height="7" rx="3.5" fill={PALETTE.forestSoft} opacity="0.9" />
          <rect x="3" y="-3" width="13" height="7" rx="3.5" fill={PALETTE.forestSoft} opacity="0.9" />
          <circle cx="17" cy="0.5" r="2.2" fill={PALETTE.sage} />
        </g>
      )}
    </g>
  )
}

/** Rack label plate, optionally highlighted as the located bay. */
export function RackLabel({ x, y, text, active = false, w = 58 }) {
  ;[x, y, w] = num(x, y, w)
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height="22"
        rx="4"
        fill={active ? PALETTE.forest : PALETTE.white}
        stroke={active ? PALETTE.forest : PALETTE.stone}
        strokeWidth="1.5"
      />
      <text
        x={x + w / 2}
        y={y + 15.5}
        textAnchor="middle"
        fontFamily="Manrope, sans-serif"
        fontSize="12"
        fontWeight="700"
        letterSpacing="0.06em"
        fill={active ? PALETTE.ivory : PALETTE.ash}
      >
        {text}
      </text>
    </g>
  )
}

/** QR code plate used on rack labels for position verification. */
export function QrPlate({ x, y, size = 34, tone = PALETTE.charcoal }) {
  ;[x, y, size] = num(x, y, size)
  const cell = size / 7
  const cells = [
    [0, 0], [1, 0], [2, 0], [4, 0], [6, 0],
    [0, 1], [2, 1], [4, 1], [5, 1], [6, 1],
    [0, 2], [1, 2], [2, 2], [3, 2], [6, 2],
    [1, 3], [3, 3], [5, 3],
    [0, 4], [2, 4], [3, 4], [4, 4], [6, 4],
    [0, 5], [1, 5], [4, 5], [6, 5],
    [0, 6], [2, 6], [3, 6], [5, 6], [6, 6],
  ]
  return (
    <g>
      <rect x={x - 3} y={y - 3} width={size + 6} height={size + 6} rx="4" fill={PALETTE.white} stroke={PALETTE.stone} strokeWidth="1.2" />
      {cells.map(([cxi, cyi]) => (
        <rect
          key={`${cxi}-${cyi}`}
          x={x + cxi * cell}
          y={y + cyi * cell}
          width={cell}
          height={cell}
          fill={tone}
        />
      ))}
    </g>
  )
}

/** Barcode block. */
export function Barcode({ x, y, w = 120, h = 40, tone = PALETTE.charcoal }) {
  ;[x, y, w, h] = num(x, y, w, h)
  const widths = [3, 1.5, 2, 4, 1.5, 2.5, 1.5, 3.5, 2, 1.5, 3, 2.5, 1.5, 4, 2, 1.5, 3, 2]
  let cursor = 0
  return (
    <g>
      <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} rx="3" fill={PALETTE.white} />
      {widths.map((bw, i) => {
        const bx = x + cursor
        cursor += bw + 3
        return i % 2 === 0 ? (
          <rect key={i} x={bx} y={y} width={bw} height={h} fill={tone} />
        ) : null
      })}
    </g>
  )
}

/** Floating UI chip used to annotate scenes. */
export function Chip({ x, y, w = 190, h = 44, title, value, tone = 'light', icon }) {
  ;[x, y, w, h] = num(x, y, w, h)
  const dark = tone === 'dark'
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={h / 2}
        fill={dark ? PALETTE.forest : PALETTE.white}
        stroke={dark ? PALETTE.forest : PALETTE.stone}
        strokeWidth="1.5"
      />
      {icon !== false && (
        <circle cx={x + h / 2} cy={y + h / 2} r={h / 2 - 9} fill={dark ? PALETTE.sage : PALETTE.sage} opacity={dark ? 0.9 : 0.5} />
      )}
      <text
        x={x + h + 2}
        y={y + h / 2 - 3}
        fontFamily="Inter, sans-serif"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="0.14em"
        fill={dark ? PALETTE.sage : PALETTE.ash}
      >
        {title}
      </text>
      <text
        x={x + h + 2}
        y={y + h / 2 + 13}
        fontFamily="Manrope, sans-serif"
        fontSize="14"
        fontWeight="700"
        fill={dark ? PALETTE.ivory : PALETTE.charcoal}
      >
        {value}
      </text>
    </g>
  )
}

/** Overhead warehouse structure: trusses and skylights. */
export function Ceiling({ uid }) {
  return (
    <g opacity="0.5">
      <rect x="0" y="0" width="960" height="86" fill={PALETTE.offwhite} />
      {[80, 300, 520, 740].map((x) => (
        <rect key={x} x={x} y="24" width="140" height="18" rx="3" fill={PALETTE.white} opacity="0.95" />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line
          key={i}
          x1={i * 160}
          y1="0"
          x2={i * 160 + 60}
          y2="86"
          stroke={PALETTE.stone}
          strokeWidth="3"
          opacity="0.6"
        />
      ))}
      <line x1="0" y1="86" x2="960" y2="86" stroke={PALETTE.stone} strokeWidth="2.5" />
    </g>
  )
}
