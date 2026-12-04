/**
 * Drawn stand-in for before/after photos until Splash sends its own.
 * The same car, muddy or clean, so the slider compares like with like.
 */
const BODY =
  "M28 150 L28 128 Q30 111 56 107 L108 101 Q133 70 165 62 L252 59 Q288 61 314 96 L356 103 Q378 108 378 128 L378 150 Z";
const FRONT_WINDOW = "M122 101 Q141 76 166 70 L207 68 L207 101 Z";
const REAR_WINDOW = "M217 68 L252 68 Q276 71 297 99 L217 101 Z";

// Fixed positions, so the drawing is identical on server and client.
const MUD = [
  [60, 140, 7], [78, 132, 4], [118, 146, 9], [140, 136, 5], [168, 148, 6], [190, 131, 3], [214, 143, 8],
  [236, 137, 4], [262, 147, 7], [330, 140, 6], [350, 131, 4], [366, 145, 5], [48, 124, 3], [150, 122, 3],
  [244, 120, 2.5], [300, 116, 3], [88, 116, 2.5], [200, 110, 2],
] as const;

function Wheel({ cx, dirty }: { cx: number; dirty: boolean }) {
  return (
    <g>
      <circle cx={cx} cy={152} r={27} fill="#14202a" />
      <circle cx={cx} cy={152} r={15} fill={dirty ? "#7d7666" : "#d9e4ea"} />
      <circle cx={cx} cy={152} r={5} fill={dirty ? "#5a5447" : "#8ea3b0"} />
      {!dirty && <path d={`M${cx - 10} ${144} q6 -5 14 -3`} stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />}
    </g>
  );
}

export type ArtView = "exterior" | "interior";

// Crumbs and stains on the seat and floor mat (fixed, like MUD).
const CRUMBS = [
  [110, 160, 2.5], [128, 166, 2], [150, 158, 3], [176, 168, 2], [196, 160, 2.5], [214, 170, 2], [232, 163, 1.8],
  [200, 189, 2.5], [236, 191, 2], [262, 187, 3], [300, 190, 2], [330, 188, 2.5], [356, 191, 2],
] as const;

/** Front seat and dashboard, seen from the open door. */
function Interior({ dirty, label }: { dirty: boolean; label: string }) {
  const seat = dirty ? "#8c8070" : "#2f4656";
  const seatEdge = dirty ? "#6e6353" : "#1f3240";
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label={label} className="h-full w-full">
      <rect width="400" height="200" fill={dirty ? "#d9d0bf" : "#dbeef6"} />
      {/* window */}
      <path d="M40 8 H372 Q384 8 384 20 V66 H40 Z" fill={dirty ? "#b9b4a4" : "#f4fbff"} />
      <path d="M210 8 V66" stroke={dirty ? "#9c9583" : "#c9e3ef"} strokeWidth="6" />
      {/* dashboard and steering wheel */}
      <path d="M246 66 H400 V122 H262 Q246 122 246 106 Z" fill={dirty ? "#6b6457" : "#22323d"} />
      <rect x="300" y="78" width="70" height="16" rx="5" fill={dirty ? "#8d8574" : "#3c90d8"} opacity={dirty ? 1 : 0.85} />
      <circle cx="292" cy="112" r="30" fill="none" stroke={dirty ? "#4e483d" : "#101b23"} strokeWidth="9" />
      <circle cx="292" cy="112" r="7" fill={dirty ? "#4e483d" : "#101b23"} />
      {/* seat: headrest, backrest, cushion */}
      <rect x="74" y="18" width="52" height="26" rx="11" fill={seat} />
      <path d="M86 178 L66 62 Q64 46 82 46 L122 46 Q138 46 140 62 L156 152 Z" fill={seat} />
      <path d="M92 150 H236 Q250 150 250 164 V174 Q250 184 238 184 H92 Z" fill={seat} />
      <path d="M86 70 L100 160 M120 66 L132 150" stroke={seatEdge} strokeWidth="3" opacity={0.8} />
      {/* floor mat */}
      <rect x="160" y="184" width="226" height="12" rx="4" fill={dirty ? "#5e5646" : "#1f3240"} />
      {dirty ? (
        <g>
          <ellipse cx="108" cy="104" rx="14" ry="9" fill="#5e5442" opacity={0.55} />
          <ellipse cx="190" cy="166" rx="18" ry="6" fill="#5e5442" opacity={0.5} />
          <path d="M262 80 l40 -6 M268 98 l60 -4" stroke="#b5ad99" strokeWidth="3" opacity={0.6} />
          {CRUMBS.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill="#3f382c" opacity={0.8} />
          ))}
        </g>
      ) : (
        <g>
          <path d="M78 64 Q74 100 88 150" stroke="#ffffff" strokeWidth="3" opacity={0.35} fill="none" strokeLinecap="round" />
          <path d="M100 157 H232" stroke="#ffffff" strokeWidth="2.5" opacity={0.3} strokeLinecap="round" />
          {[[160, 36], [350, 140], [214, 120]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 9} L${x + 2.5} ${y - 2.5} L${x + 9} ${y} L${x + 2.5} ${y + 2.5} L${x} ${y + 9} L${x - 2.5} ${y + 2.5} L${x - 9} ${y} L${x - 2.5} ${y - 2.5} Z`} fill={i === 0 ? "#0b7be5" : "#ffffff"} />
          ))}
        </g>
      )}
    </svg>
  );
}

export function CarArt({ dirty, label, view = "exterior" }: { dirty: boolean; label: string; view?: ArtView }) {
  if (view === "interior") return <Interior dirty={dirty} label={label} />;
  const id = dirty ? "d" : "c";
  return (
    <svg viewBox="0 0 400 200" role="img" aria-label={label} className="h-full w-full">
      <defs>
        <linearGradient id={`body-${id}`} x1="0" y1="0" x2="0" y2="1">
          {dirty ? (
            <>
              <stop offset="0" stopColor="#8f8672" />
              <stop offset="1" stopColor="#675d4b" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#2f95f2" />
              <stop offset="1" stopColor="#075bb0" />
            </>
          )}
        </linearGradient>
        <linearGradient id={`glass-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={dirty ? "#a7a99d" : "#e8f8ff"} />
          <stop offset="1" stopColor={dirty ? "#7f8279" : "#9fd8f2"} />
        </linearGradient>
      </defs>
      <rect width="400" height="200" fill={dirty ? "#e4ddcf" : "#dff1f8"} />
      <ellipse cx="200" cy="180" rx="180" ry="10" fill="#102431" opacity={0.18} />
      <path d={BODY} fill={`url(#body-${id})`} />
      <path d={FRONT_WINDOW} fill={`url(#glass-${id})`} />
      <path d={REAR_WINDOW} fill={`url(#glass-${id})`} />
      <rect x="352" y="112" width="18" height="8" rx="3" fill={dirty ? "#b9ad8c" : "#fff6c9"} />
      <rect x="34" y="114" width="12" height="7" rx="3" fill={dirty ? "#7a5a48" : "#ff6b5e"} />
      {dirty ? (
        <g fill="#4e4535">
          {MUD.map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} opacity={0.75} />
          ))}
          <path d="M70 108 q60 -8 120 -4" stroke="#5e5442" strokeWidth="3" opacity={0.35} fill="none" />
          <path d="M140 80 l30 18 M240 72 l-20 24" stroke="#d6d2c2" strokeWidth="2" opacity={0.5} />
        </g>
      ) : (
        <g>
          <path d="M60 112 Q200 98 352 108" stroke="#ffffff" strokeWidth="4" opacity={0.65} fill="none" strokeLinecap="round" />
          <path d="M150 78 l18 -6 M228 74 l20 -2" stroke="#ffffff" strokeWidth="3" opacity={0.9} strokeLinecap="round" />
          {[[96, 58], [330, 70], [270, 40]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y - 9} L${x + 2.5} ${y - 2.5} L${x + 9} ${y} L${x + 2.5} ${y + 2.5} L${x} ${y + 9} L${x - 2.5} ${y + 2.5} L${x - 9} ${y} L${x - 2.5} ${y - 2.5} Z`} fill="#ffffff" />
          ))}
        </g>
      )}
      <Wheel cx={96} dirty={dirty} />
      <Wheel cx={306} dirty={dirty} />
    </svg>
  );
}
