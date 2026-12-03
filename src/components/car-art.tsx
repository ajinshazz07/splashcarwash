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

export function CarArt({ dirty, label }: { dirty: boolean; label: string }) {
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
