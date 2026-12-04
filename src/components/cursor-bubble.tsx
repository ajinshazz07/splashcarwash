"use client";

import { useEffect, useRef } from "react";

const ACTIVE = "a, button, [role=button], input, select, textarea, label, summary";

/**
 * A soap bubble that trails the mouse and swells over anything clickable.
 * Mouse and trackpad only, never on touch screens, and off when the visitor
 * prefers reduced motion. The normal cursor stays visible.
 */
export function CursorBubble() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0, y = 0, frame = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      el.dataset.over = (e.target as Element | null)?.closest?.(ACTIVE) ? "1" : "";
      el.dataset.on = "1";
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        });
      }
    };
    const leave = () => { el.dataset.on = ""; };
    const down = () => { el.dataset.down = "1"; };
    const up = () => { el.dataset.down = ""; };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <div ref={ref} aria-hidden="true" className="cursor-bubble" />;
}
