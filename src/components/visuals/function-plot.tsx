"use client";

import { C, Canvas, FONT } from "./Canvas";

const X_MIN = -4.2;
const X_MAX = 4.2;
const Y_MIN = -2.4;
const Y_MAX = 5.4;

const sx = (x: number) => 100 + ((x - X_MIN) / (X_MAX - X_MIN)) * 700;
const sy = (y: number) => 460 - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * 350;

const FNS = {
  square: {
    f: (x: number) => 0.32 * x * x - 1.2,
    label: "f(x) = 0.32x² − 1.2",
  },
  cubic: {
    f: (x: number) => 0.06 * x ** 3 - 0.9 * x + 1.2,
    label: "f(x) = 0.06x³ − 0.9x + 1.2",
  },
  sine: {
    f: (x: number) => 1.5 * Math.sin(0.9 * x) + 1.1,
    label: "f(x) = 1.5·sin(0.9x) + 1.1",
  },
  relu: {
    f: (x: number) => Math.max(0, x) * 1.15 - 0.7,
    label: "ReLU: max(0, x)",
  },
  sigmoid: {
    f: (x: number) => 4.2 / (1 + Math.exp(-1.4 * x)) - 1.4,
    label: "sigmoid, scaled",
  },
};

type FnKey = keyof typeof FNS;

export function FunctionPlot({ p }: { p: Record<string, unknown> }) {
  const key = (typeof p.fn === "string" && p.fn in FNS ? p.fn : "cubic") as FnKey;
  const fn = FNS[key];
  const x = Number(p.x ?? 0);
  const showTangent = Boolean(p.showTangent);
  const showSlope = Boolean(p.showSlope);
  const showPoint = p.showPoint !== false;

  const y = fn.f(x);
  const h = 0.0005;
  const slope = (fn.f(x + h) - fn.f(x - h)) / (2 * h);

  const path = Array.from({ length: 161 }, (_, i) => {
    const px = X_MIN + (i / 160) * (X_MAX - X_MIN);
    return `${i === 0 ? "M" : "L"}${sx(px).toFixed(1)} ${sy(fn.f(px)).toFixed(1)}`;
  }).join(" ");

  const tangentAt = (t: number) => y + slope * (t - x);
  const tx1 = x - 1.15;
  const tx2 = x + 1.15;

  return (
    <Canvas caption={showSlope ? `f(${x.toFixed(1)}) = ${y.toFixed(2)} · f′ = ${slope.toFixed(2)}` : fn.label}>
      {[-4, -2, 2, 4].map((tick) => (
        <g key={tick}>
          <path d={`M${sx(tick)} ${sy(Y_MAX)} V${sy(Y_MIN)}`} stroke={C.line} opacity={0.45} />
          <text x={sx(tick)} y={sy(0) + 22} textAnchor="middle" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
            {tick}
          </text>
        </g>
      ))}
      {[-2, 0, 2, 4].map((tick) => (
        <g key={tick}>
          <path d={`M${sx(X_MIN)} ${sy(tick)} H${sx(X_MAX)}`} stroke={C.line} opacity={0.45} />
          <text x={sx(0) - 12} y={sy(tick) + 4} textAnchor="end" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
            {tick}
          </text>
        </g>
      ))}

      <path d={`M${sx(X_MIN)} ${sy(0)} H${sx(X_MAX)}`} stroke={C.muted} strokeWidth={1.5} />
      <path d={`M${sx(0)} ${sy(Y_MIN)} V${sy(Y_MAX)}`} stroke={C.muted} strokeWidth={1.5} />
      <text x={sx(X_MAX) + 8} y={sy(0) + 4} fontSize={11.5} fontFamily={FONT.sans} fill={C.muted}>
        x
      </text>
      <text x={sx(0) + 8} y={sy(Y_MAX) - 6} fontSize={11.5} fontFamily={FONT.sans} fill={C.muted}>
        y
      </text>

      <path d={path} fill="none" stroke={C.ink} strokeWidth={2.6} strokeLinecap="round" />

      {showTangent ? (
        <g>
          <path
            d={`M${sx(tx1)} ${sy(tangentAt(tx1))} L${sx(tx2)} ${sy(tangentAt(tx2))}`}
            stroke={C.amber}
            strokeWidth={2.6}
            strokeDasharray="7 5"
          />
          <text
            x={sx(x) + (slope >= 0 ? 18 : -18)}
            y={sy(y) - 30}
            textAnchor={slope >= 0 ? "start" : "end"}
            fontSize={11}
            fontFamily={FONT.mono}
            fill={C.amber}
          >
            slope {slope.toFixed(2)}
          </text>
        </g>
      ) : null}

      {showPoint ? (
        <g>
          <path d={`M${sx(x)} ${sy(y)} V${sy(0)}`} stroke={C.accent} strokeWidth={1.3} strokeDasharray="4 5" />
          <circle cx={sx(x)} cy={sy(y)} r={9} fill={C.accent} opacity={0.16} />
          <circle cx={sx(x)} cy={sy(y)} r={5.5} fill={C.accent} />
          <text x={sx(x) + 14} y={sy(y) + 22} fontSize={11.5} fontFamily={FONT.mono} fill={C.ink}>
            ({x.toFixed(1)}, {y.toFixed(2)})
          </text>
        </g>
      ) : null}
    </Canvas>
  );
}
