/**
 * Hero background: foam bubbles drifting up and a slow water line at the
 * bottom. CSS only; frozen when the visitor prefers reduced motion.
 */
// [left %, size px, duration s, delay s] — fixed so server and browser match.
const BUBBLES = [
  [4, 18, 16, 0], [12, 34, 22, 6], [21, 12, 14, 3], [33, 26, 19, 10], [45, 14, 17, 1],
  [56, 40, 24, 8], [64, 16, 15, 12], [73, 28, 20, 4], [84, 12, 13, 9], [92, 36, 23, 2],
] as const;

const WAVE = "M0 30 C 150 0 350 60 600 30 C 850 0 1050 60 1200 30 L1200 60 L0 60 Z";

export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="hero-backdrop pointer-events-none absolute inset-0 overflow-hidden">
      {BUBBLES.map(([left, size, dur, delay], i) => (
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
      <svg className="wave wave-front" viewBox="0 0 1200 60" preserveAspectRatio="none">
        <path d={WAVE} />
        <path d={WAVE} transform="translate(1200 0)" />
      </svg>
    </div>
  );
}
