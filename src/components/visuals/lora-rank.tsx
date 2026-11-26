"use client";

import { useState } from "react";
import { C, Canvas, FONT } from "./Canvas";

const D = 4096;
const CELL = 18;

function Grid({
  x,
  y,
  rows,
  cols,
  filled,
  label,
  sub,
  accent,
}: {
  x: number;
  y: number;
  rows: number;
  cols: number;
  filled?: boolean;
  label?: string;
  sub?: string;
  accent?: boolean;
}) {
  return (
    <g>
      {label ? (
        <text x={x} y={y - 16} fontSize={11} fontFamily={FONT.mono} fill={accent ? C.accent : C.muted}>
          {label}
        </text>
      ) : null}
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <rect
            key={`${r}-${c}`}
            x={x + c * CELL}
            y={y + r * CELL}
            width={CELL - 2}
            height={CELL - 2}
            rx={2}
            fill={accent ? C.accent : filled ? C.ink : C.line}
            opacity={accent ? 0.55 : filled ? 0.16 : 0.45}
          />
        )),
      )}
      {sub ? (
        <text x={x} y={y + rows * CELL + 20} fontSize={10} fontFamily={FONT.mono} fill={C.muted}>
          {sub}
        </text>
      ) : null}
    </g>
  );
}

export function LoraRank({ p }: { p: Record<string, unknown> }) {
  const interactive = Boolean(p.interactive);
  const initial = Math.min(64, Math.max(1, Number(p.rank ?? 8)));
  const [rank, setRank] = useState(initial);
  const r = interactive ? rank : initial;

  const shown = Math.min(8, r);
  const full = D * D;
  const trainable = 2 * D * r;
  const pct = (trainable / full) * 100;

  const body = (
    <>
      <text x={450} y={84} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        LOW-RANK ADAPTER
      </text>

      <Grid x={66} y={176} rows={8} cols={8} filled label="W · frozen" sub={`${D} × ${D}`} />
      <text x={232} y={272} textAnchor="middle" fontSize={24} fontFamily={FONT.mono} fill={C.muted}>
        +
      </text>

      <Grid x={258} y={176} rows={8} cols={shown} accent label="B" sub={`${D} × ${r}`} />
      <text x={258 + shown * CELL + 20} y={272} textAnchor="middle" fontSize={20} fontFamily={FONT.mono} fill={C.muted}>
        ×
      </text>

      <Grid x={258 + shown * CELL + 40} y={176} rows={shown} cols={8} accent label="A" sub={`${r} × ${D}`} />

      <g>
        <rect x={626} y={176} width={234} height={150} rx={10} fill={C.paper} stroke={C.line} />
        <text x={644} y={202} fontSize={9.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.08em">
          TRAINABLE
        </text>
        <text x={644} y={230} fontSize={18} fontFamily={FONT.mono} fill={C.accent}>
          {trainable.toLocaleString()}
        </text>
        <text x={644} y={252} fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
          of {full.toLocaleString()}
        </text>
        <text x={644} y={286} fontSize={16} fontFamily={FONT.mono} fill={C.ink}>
          {pct.toFixed(2)}%
        </text>
        <text x={644} y={308} fontSize={10} fontFamily={FONT.sans} fill={C.muted}>
          rank {r} · no inference cost
        </text>
      </g>

      <text x={450} y={430} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={C.muted}>
        W′ = W + (α / r) · B · A
      </text>
      <text x={450} y={462} textAnchor="middle" fontSize={11.5} fontFamily={FONT.sans} fill={C.muted}>
        B starts at zero, so the adapted model begins identical to the original
      </text>
    </>
  );

  if (!interactive) {
    return <Canvas caption={`rank ${r} · ${pct.toFixed(2)}% of weights trained`}>{body}</Canvas>;
  }

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="min-h-0 flex-1">
        <Canvas caption={`rank ${r} · ${pct.toFixed(2)}% of weights trained`}>{body}</Canvas>
      </div>
      <div className="rounded-xl border border-line bg-paper px-4 py-3">
        <div className="mb-2 flex items-center justify-between text-xs">
          <label htmlFor="rank" className="font-mono text-muted">
            LoRA rank r
          </label>
          <span className="font-mono text-ink">{r}</span>
        </div>
        <input
          id="rank"
          type="range"
          min={1}
          max={64}
          step={1}
          value={r}
          onChange={(e) => setRank(Number(e.target.value))}
          className="w-full accent-[var(--color-accent)]"
        />
        <p className="mt-2 text-[11.5px] text-muted">more rank = more capacity = more trainable parameters</p>
      </div>
    </div>
  );
}
