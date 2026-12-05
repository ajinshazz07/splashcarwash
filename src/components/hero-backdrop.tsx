/**
 * Hero background: foam bubbles drifting up and a slow water line at the
 * bottom. CSS only; frozen when the visitor prefers reduced motion.
 */
// [left %, size px, duration s, delay s] — fixed so server and browser match.
// [left %, size px, seconds to rise, start offset s]
export const BUBBLES = [
  [4, 18, 8, 0], [12, 34, 11, 3], [21, 12, 7, 1.5], [33, 26, 9.5, 5], [45, 14, 8.5, 0.5],
  [56, 40, 12, 4], [64, 16, 7.5, 6], [73, 28, 10, 2], [84, 12, 6.5, 4.5], [92, 36, 11.5, 1],
  [8, 10, 6, 2.5], [17, 22, 9, 7], [27, 16, 7, 4], [39, 30, 10.5, 1.2], [50, 10, 6, 3.3],
  [60, 24, 9, 0.8], [69, 12, 6.8, 5.5], [78, 20, 8.2, 2.2], [88, 26, 9.8, 6.4], [96, 14, 7.2, 3.8],
] as const;

export const WAVE = "M0 30 C 150 0 350 60 600 30 C 850 0 1050 60 1200 30 L1200 60 L0 60 Z";

/** [edge] is the colour of the section below, so the water line flows into it. */
export function HeroBackdrop({ edge = "var(--color-rinse)", bubbles = BUBBLES.length, clear = false }: { edge?: string; bubbles?: number; clear?: boolean }) {
  return (
    <div aria-hidden="true" className={`hero-backdrop pointer-events-none absolute inset-0 overflow-hidden ${clear ? "hero-backdrop-clear" : ""}`}>
      {BUBBLES.slice(0, bubbles).map(([left, size, dur, delay], i) => (
        <span
          key={i}
          className="bubble"
          style={{ left: `${left}%`, width: size, height: size, animationDuration: `${dur}s`, animationDelay: `-${delay}s` }}
        />
      ))}
      <svg className="wave wave-back" viewBox="0 0 1200 60" preserveAspectRatio="none">
        <path d={WAVE} />
        <path d={WAVE} transform="translate(1200 0)" />
      </svg>
      <svg className="wave wave-front" viewBox="0 0 1200 60" preserveAspectRatio="none" style={{ fill: edge }}>
        <path d={WAVE} />
        <path d={WAVE} transform="translate(1200 0)" />
      </svg>
    </div>
  );
}
