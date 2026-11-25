"use client";

import { useState } from "react";
import { C, Canvas, FONT } from "./Canvas";

const W_MIN = -1;
const W_MAX = 8.5;
const BEST = 3.2;
const CURVE = 0.18;
const FLOOR = 0.35;
const LOSS_MAX = 6;

const sx = (w: number) => 90 + ((w - W_MIN) / (W_MAX - W_MIN)) * 760;
const sy = (l: number) => 470 - (l / LOSS_MAX) * 400;
const loss = (w: number) => CURVE * (w - BEST) ** 2 + FLOOR;
const grad = (w: number) => 2 * CURVE * (w - BEST);

const CURVE_PATH = Array.from({ length: 120 }, (_, i) => {
  const w = W_MIN + (i / 119) * (W_MAX - W_MIN);
  return `${i === 0 ? "M" : "L"}${sx(w).toFixed(1)} ${sy(loss(w)).toFixed(1)}`;
}).join(" ");

export function LossCurve({ p }: { p: Record<string, unknown> }) {
  const interactive = Boolean(p.interactive);
  const [dragged, setDragged] = useState<number>(Number(p.w ?? 6.5));
  const w = interactive ? dragged : Number(p.w ?? 6.5);

  const l = loss(w);
  const g = grad(w);
  const showGuides = Boolean(p.showGuides);
  const showTangent = Boolean(p.showTangent);

  const tangentSpan = 1.15;
  const tx1 = w - tangentSpan;
  const tx2 = w + tangentSpan;
  const ty1 = loss(w) - g * tangentSpan;
  const ty2 = loss(w) + g * tangentSpan;

  const body = (
    <>
      {[0, 1.5, 3, 4.5, 6].map((tick) => (
        <g key={tick}>
          <path d={`M${sx(W_MIN)} ${sy(tick)} H${sx(W_MAX)}`} stroke={C.line} opacity={0.5} />
          <text x={sx(W_MIN) - 14} y={sy(tick) + 4} textAnchor="end" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
            {tick}
          </text>
        </g>
      ))}

      {[0, 2, 4, 6, 8].map((tick) => (
        <text key={tick} x={sx(tick)} y={496} textAnchor="middle" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
          w={tick}
        </text>
      ))}

      <path d={`M${sx(W_MIN)} 470 H${sx(W_MAX)}`} stroke={C.muted} strokeWidth={1.4} />
      <text x={sx(W_MAX) + 8} y={474} fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
        w
      </text>
      <text x={82} y={62} fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
        loss
      </text>

      <path d={CURVE_PATH} fill="none" stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />

      <circle cx={sx(BEST)} cy={sy(FLOOR)} r={4} fill={C.good} />
      <text x={sx(BEST) - 10} y={sy(FLOOR) - 8} textAnchor="end" fontSize={11} fontFamily={FONT.mono} fill={C.good}>
        min
      </text>

      {showTangent ? (
        <g>
          <path
            d={`M${sx(tx1)} ${sy(ty1)} L${sx(tx2)} ${sy(ty2)}`}
            stroke={C.amber}
            strokeWidth={2.5}
            strokeDasharray="7 5"
          />
          <text x={sx(tx1) - 10} y={sy(ty1) + 4} textAnchor="end" fontSize={11} fontFamily={FONT.mono} fill={C.amber}>
            slope {g.toFixed(2)}
          </text>
        </g>
      ) : null}

      {showGuides ? (
        <g>
          <path d={`M${sx(w)} ${sy(l)} V470`} stroke={C.accent} strokeWidth={1.5} strokeDasharray="4 5" />
          <path d={`M${sx(w)} ${sy(l)} H90`} stroke={C.accent} strokeWidth={1.5} strokeDasharray="4 5" />
        </g>
      ) : null}

      <circle cx={sx(w)} cy={sy(l)} r={9} fill={C.accent} opacity={0.18} />
      <circle cx={sx(w)} cy={sy(l)} r={5.5} fill={C.accent} />

      <g>
        <rect x={sx(w) + 16} y={sy(l) - 44} width={126} height={30} rx={8} fill={C.paper} stroke={C.line} />
        <text x={sx(w) + 26} y={sy(l) - 24} fontSize={12} fontFamily={FONT.mono} fill={C.ink}>
          loss {l.toFixed(2)}
        </text>
      </g>

      <text x={450} y={534} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={C.muted}>
        L(w) = 0.18·(w − 3.2)² + 0.35
      </text>
    </>
  );

  if (!interactive) {
    return <Canvas caption={`w = ${w.toFixed(1)} · loss = ${l.toFixed(2)}`}>{body}</Canvas>;
  }

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="min-h-0 flex-1">
        <Canvas caption={`w = ${w.toFixed(1)} · loss = ${l.toFixed(2)}`}>{body}</Canvas>
      </div>
      <div className="rounded-xl border border-line bg-paper px-4 py-3">
        <div className="mb-2 flex items-center justify-between text-xs">
          <label htmlFor="loss-w" className="font-mono text-muted">
            parameter w
          </label>
          <span className="font-mono text-ink">{w.toFixed(2)}</span>
        </div>
        <input
          id="loss-w"
          type="range"
          min={W_MIN}
          max={W_MAX}
          step={0.05}
          value={w}
          onChange={(e) => setDragged(Number(e.target.value))}
          className="w-full accent-[var(--color-accent)]"
        />
        <p className="mt-2 text-[11.5px] text-muted">drag to move the parameter — the loss follows</p>
      </div>
    </div>
  );
}
