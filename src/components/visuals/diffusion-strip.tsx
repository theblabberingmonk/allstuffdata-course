"use client";

import { useState } from "react";
import { C, Canvas, FONT } from "./Canvas";

const STEPS = [1, 0.75, 0.5, 0.25, 0];

function noiseValue(x: number, y: number, seed: number) {
  const n = Math.sin((x + seed) * 12.9898 + (y + seed) * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

function Scene({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g>
      <rect x={x} y={y} width={size} height={size} fill={C.paper} />
      <rect x={x} y={y} width={size} height={size * 0.56} fill={C.accent} opacity={0.16} />
      <circle cx={x + size * 0.72} cy={y + size * 0.24} r={size * 0.1} fill={C.amber} opacity={0.9} />
      <path
        d={`M${x} ${y + size} L${x + size * 0.34} ${y + size * 0.52} L${x + size * 0.62} ${y + size} Z`}
        fill={C.ink}
        opacity={0.48}
      />
      <path
        d={`M${x + size * 0.44} ${y + size} L${x + size * 0.74} ${y + size * 0.66} L${x + size} ${y + size} Z`}
        fill={C.ink}
        opacity={0.3}
      />
      <rect x={x} y={y} width={size} height={size} fill="none" stroke={C.line} />
    </g>
  );
}

function Noise({ x, y, size, level, seed }: { x: number; y: number; size: number; level: number; seed: number }) {
  if (level <= 0) return null;
  const n = 14;
  const cell = size / n;
  return (
    <g opacity={level} clipPath={`url(#noise-clip-${seed})`}>
      <defs>
        <clipPath id={`noise-clip-${seed}`}>
          <rect x={x} y={y} width={size} height={size} />
        </clipPath>
      </defs>
      {Array.from({ length: n }, (_, gy) =>
        Array.from({ length: n }, (_, gx) => {
          const v = noiseValue(gx, gy, seed);
          return (
            <rect
              key={`${gx}-${gy}`}
              x={x + gx * cell}
              y={y + gy * cell}
              width={cell + 0.5}
              height={cell + 0.5}
              fill={v > 0.5 ? C.ink : C.paper}
              opacity={0.18 + v * 0.62}
            />
          );
        }),
      )}
    </g>
  );
}

export function DiffusionStrip({ p }: { p: Record<string, unknown> }) {
  const interactive = Boolean(p.interactive);
  const initial = Number(p.noise ?? 0.7);
  const [dragged, setDragged] = useState(initial);
  const level = interactive ? dragged : initial;

  const inner = (
    <>
      <text x={450} y={74} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        DENOISING
      </text>

      <g>
        <Scene x={110} y={104} size={244} />
        <Noise x={110} y={104} size={244} level={level} seed={3} />
        <text x={232} y={372} textAnchor="middle" fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
          noise {level.toFixed(2)}
        </text>
      </g>

      <g>
        <text x={400} y={128} fontSize={11} fontFamily={FONT.mono} fill={C.accent} letterSpacing="0.08em">
          WHAT THE MODEL DOES
        </text>
        <text x={400} y={156} fontSize={11.5} fontFamily={FONT.sans} fill={C.muted}>
          Training: add noise to real images, ask the U-Net to predict it.
        </text>
        <text x={400} y={182} fontSize={11.5} fontFamily={FONT.sans} fill={C.muted}>
          Generation: start from pure noise, subtract its prediction, repeat.
        </text>
        <text x={400} y={222} fontSize={11} fontFamily={FONT.mono} fill={C.ink}>
          {level > 0.66
            ? "mostly noise → predict a big correction"
            : level > 0.25
              ? "shapes appear → edges, then objects"
              : "clean → this is the sample"}
        </text>
        <text x={400} y={256} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
          20–50 steps, same weights, different starting noise.
        </text>

        {STEPS.map((t, i) => {
          const x = 400 + i * 96;
          const size = 76;
          return (
            <g key={t}>
              <Scene x={x} y={286} size={size} />
              <Noise x={x} y={286} size={size} level={t} seed={i + 7} />
              <rect x={x} y={286} width={size} height={size} fill="none" stroke={C.line} />
              <text x={x + size / 2} y={378} textAnchor="middle" fontSize={9} fontFamily={FONT.mono} fill={C.muted}>
                {t.toFixed(2)}
              </text>
            </g>
          );
        })}
      </g>
    </>
  );

  if (!interactive) {
    return <Canvas caption={`noise ${level.toFixed(2)} · one denoising step`}>{inner}</Canvas>;
  }

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="min-h-0 flex-1">
        <Canvas caption={`noise ${level.toFixed(2)}`}>{inner}</Canvas>
      </div>
      <div className="rounded-xl border border-line bg-paper px-4 py-3">
        <div className="mb-2 flex items-center justify-between text-xs">
          <label htmlFor="noise" className="font-mono text-muted">
            noise level
          </label>
          <span className="font-mono text-ink">{level.toFixed(2)}</span>
        </div>
        <input
          id="noise"
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={level}
          onChange={(e) => setDragged(Number(e.target.value))}
          className="w-full accent-[var(--color-accent)]"
        />
        <p className="mt-2 text-[11.5px] text-muted">drag from noise to a picture — generation runs this loop in reverse</p>
      </div>
    </div>
  );
}
