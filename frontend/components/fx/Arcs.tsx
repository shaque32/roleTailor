/**
 * Decorative concentric outline arcs for dark navy panels (auth side panel, landing call to action).
 * Original SVG written for RoleTailor on 2026-12-15: solid and dashed rings in the orange accent and the signal blue.
 * Purely decorative: aria-hidden, pointer-events-none, parent must be `relative overflow-hidden`.
 */
import { cx } from "@/lib/format";

function Rings({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 400 400" fill="none" className={cx("absolute h-[26rem] w-[26rem]", className)} aria-hidden>
      <g strokeWidth="2" transform={flip ? "rotate(180 200 200)" : undefined}>
        <circle cx="200" cy="200" r="196" stroke="#ea652b" />
        <circle cx="200" cy="200" r="158" stroke="#3f6fd1" strokeDasharray="10 9" />
        <circle cx="200" cy="200" r="120" stroke="#3f6fd1" />
      </g>
    </svg>
  );
}

export function Arcs({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cx("pointer-events-none absolute inset-0 opacity-50 sm:opacity-100", className)}>
      <Rings className="-left-56 -top-56 opacity-90" flip />
      <Rings className="-bottom-60 -right-48 opacity-90" />
    </div>
  );
}
