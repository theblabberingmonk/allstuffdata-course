"use client";

import { useState } from "react";
import { C, Canvas, FONT } from "./Canvas";

const W_MIN = -1;
const W_MAX = 8.5;
const BEST = 3.2;
const K = 0.9;
const FLOOR = 0.4;
const LOSS_MAX = 24;

const START = 7.6;
const MIN_LR = 0.02;
const MAX_LR = 1.6;

const sx = (w: number) => 90 + ((w - W_MIN) / (W_MAX - W_MIN)) * 760;
const sy = (l: number) => 470 - (Math.min(l, LOSS_MAX) / LOSS_MAX) * 400;
const loss = (w: number) => K * (w - BEST) ** 2 + FLOOR;
const grad = (w: number) => 2 * K * (w - BEST);
const clampW = (w: number) => Math.min(W_MAX, Math.max(W_MIN, w));

const CURVE_PATH = Array.from({ length: 120 }, (_, i) => {
  const w = W_MIN + (i / 119) * (W_MAX - W_MIN);
  return `${i === 0 ? "M" : "L"}${sx(w).toFixed(1)} ${sy(loss(w)).toFixed(1)}`;
}).join(" ");

function descend(w0: number, lr: number, steps: number) {
  const trail = [w0];
  let w = w0;
  for (let i = 0; i < steps; i++) {
    w = w - lr * grad(w);
    trail.push(Number.isFinite(w) ? w : w0);
  }
  return trail;
}

export function GradientBall({ p }: { p: Record<string, unknown> }) {
  const interactive = Boolean(p.interactive);
  const [sr, setSr] = useState({ lr: Number(p.lr ?? 0.35), w: START, trail: [START], steps: 0 });
  const [lrDragged, setLrDragged] = useState(Number(p.lr ?? 0.35));

  const lr = interactive ? sr.lr : Number(p.lr ?? 0.35);
  const w = interactive ? sr.w : Number(p.w ?? START);
  const steps = Number(p.steps ?? 0);
  const trail = interactive ? sr.trail : descend(w, lr, steps);

  const l = loss(w);
  const g = grad(w);
  const arrowLen = Math.max(22, Math.min(120, Math.abs(g) * 34));

  const body = (
    <>
      <defs>
        <marker id="gb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.amber} />
        </marker>
      </defs>

      {[0, 6, 12, 18, 24].map((tick) => (
        <g key={tick}>
          <path d={`M${sx(W_MIN)} ${sy(tick)} H${sx(W_MAX)}`} stroke={C.line} opacity={0.45} />
          <text x={sx(W_MIN) - 14} y={sy(tick) + 4} textAnchor="end" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
            {tick}
          </text>
        </g>
      ))}

      {[0, 2, 4, 6, 8].map((tick) => (
        <text key={tick} x={sx(tick)} y={496} textAnchor="middle" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
          {tick}
        </text>
      ))}

      <path d={`M${sx(W_MIN)} 470 H${sx(W_MAX)}`} stroke={C.muted} strokeWidth={1.4} />
      <text x={82} y={62} fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
        loss
      </text>

      <path d={CURVE_PATH} fill="none" stroke={C.ink} strokeWidth={2.5} strokeLinecap="round" />
      <circle cx={sx(BEST)} cy={sy(FLOOR)} r={4} fill={C.good} />

      {trail.length > 1 ? (
        <g>
          <path
            d={trail
              .map((t, i) => `${i === 0 ? "M" : "L"}${sx(clampW(t))} ${sy(loss(t))}`)
              .join(" ")}
            fill="none"
            stroke={C.accent}
            strokeWidth={1.6}
            strokeDasharray="5 5"
            opacity={0.7}
          />
          {trail.slice(0, -1).map((t, i) => (
            <circle key={i} cx={sx(clampW(t))} cy={sy(loss(t))} r={4} fill={C.accent} opacity={0.35 + (i / trail.length) * 0.4} />
          ))}
        </g>
      ) : null}

      <path
        d={`M${sx(w)} ${sy(l)} h${g >= 0 ? -arrowLen : arrowLen}`}
        stroke={C.amber}
        strokeWidth={3}
        markerEnd="url(#gb-arrow)"
      />
      <text
        x={sx(w) + (g >= 0 ? -arrowLen / 2 : arrowLen / 2)}
        y={sy(l) - 22}
        textAnchor="middle"
        fontSize={11}
        fontFamily={FONT.mono}
        fill={C.amber}
      >
        −∇L
      </text>

      <path d={`M${sx(w)} ${sy(l)} V470`} stroke={C.accent} strokeWidth={1.4} strokeDasharray="4 5" />
      <circle cx={sx(w)} cy={sy(l)} r={10} fill={C.accent} opacity={0.16} />
      <circle cx={sx(w)} cy={sy(l)} r={6} fill={C.accent} />

      <text x={450} y={534} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={C.muted}>
        w ← w − lr · 1.8·(w − 3.2)
      </text>
    </>
  );

  if (!interactive) {
    return (
      <Canvas
        caption={`w ${w.toFixed(2)} · loss ${loss(w).toFixed(2)} · grad ${g.toFixed(2)} · ${
          steps > 0 ? `${steps} step${steps > 1 ? "s" : ""}` : "ready"
        }`}
      >
        {body}
      </Canvas>
    );
  }

  const step = () => {
    setSr((s) => {
      const next = Number.isFinite(s.w) ? s.w - s.lr * grad(s.w) : START;
      const clamped = Math.min(9.5, Math.max(-2.5, next));
      return { ...s, w: clamped, trail: [...s.trail, clamped].slice(-40), steps: s.steps + 1 };
    });
  };

  const reset = () => setSr({ lr: sr.lr, w: START, trail: [START], steps: 0 });

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="min-h-0 flex-1">
        <Canvas caption={`step ${sr.steps}`}>{body}</Canvas>
      </div>
      <div className="rounded-xl border border-line bg-paper px-4 py-3">
        <div className="mb-2 flex items-center justify-between text-xs">
          <label htmlFor="lr" className="font-mono text-muted">
            learning rate
          </label>
          <span className="font-mono text-ink">{sr.lr.toFixed(2)}</span>
        </div>
        <input
          id="lr"
          type="range"
          min={MIN_LR}
          max={MAX_LR}
          step={0.01}
          value={lrDragged}
          onChange={(e) => {
            const v = Number(e.target.value);
            setLrDragged(v);
            setSr((s) => ({ ...s, lr: v }));
          }}
          className="w-full accent-[var(--color-accent)]"
        />
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={step}
            className="flex-1 rounded-lg bg-ink px-3 py-2 text-xs font-semibold text-cream transition hover:opacity-85"
          >
            Take a step
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-lg border border-line px-3 py-2 text-xs font-semibold text-muted transition hover:text-ink"
          >
            Reset
          </button>
        </div>
        <p className="mt-2 flex items-center justify-between font-mono text-[10.5px] text-muted">
          <span>
            loss {loss(sr.w).toFixed(2)} · grad {grad(sr.w).toFixed(2)}
          </span>
          <span>{Math.abs(grad(sr.w)) < 0.35 ? "flat — nearly there" : "still downhill"}</span>
        </p>
        <p className="mt-1 text-[11.5px] text-muted">
          small rate: crawls · large rate: bounces past the bottom
        </p>
      </div>
    </div>
  );
}
