"use client";

import type { ReactNode } from "react";

/**
 * Shared drawing surface for every visual primitive.
 * Fixed 900×560 viewBox keeps the geometry stable at any container size.
 */
export function Canvas({
  children,
  caption,
  viewBox = "0 0 900 560",
}: {
  children: ReactNode;
  caption?: string;
  viewBox?: string;
}) {
  return (
    <div className="canvas-grid relative h-full w-full overflow-hidden rounded-xl bg-paper">
      <svg
        viewBox={viewBox}
        preserveAspectRatio="xMidYMid meet"
        className="relative z-10 h-full w-full"
        role="img"
      >
        {children}
      </svg>
      {caption ? (
        <div className="absolute inset-x-3 bottom-3 z-20 flex justify-end">
          <span className="rounded-md border border-line bg-paper/90 px-2.5 py-1 font-mono text-[11px] text-muted backdrop-blur">
            {caption}
          </span>
        </div>
      ) : null}
    </div>
  );
}

export const C = {
  ink: "var(--color-ink)",
  muted: "var(--color-muted)",
  line: "var(--color-line)",
  paper: "var(--color-paper)",
  cream: "var(--color-cream)",
  accent: "var(--color-accent)",
  accentSoft: "var(--color-accent-soft)",
  amber: "var(--color-amber)",
  good: "var(--color-good)",
  bad: "var(--color-bad)",
};

export const FONT = {
  sans: "var(--font-sans)",
  mono: "var(--font-mono)",
};
