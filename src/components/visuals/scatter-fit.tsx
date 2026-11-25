"use client";

import { C, Canvas, FONT } from "./Canvas";

const POINTS: [number, number][] = [
  [1, 46],
  [2, 51],
  [3, 48],
  [4, 58],
  [5, 62],
  [6, 57],
  [7, 67],
  [8, 70],
  [9, 75],
];

const X0 = 110;
const X1 = 830;
const Y0 = 470;
const Y1 = 74;

const sx = (x: number) => X0 + (x / 10) * (X1 - X0);
const sy = (y: number) => Y0 - (y / 100) * (Y0 - Y1);

export function ScatterFit({ p }: { p: Record<string, unknown> }) {
  const slope = Number(p.slope ?? 1);
  const intercept = Number(p.intercept ?? 45);
  const showResiduals = Boolean(p.showResiduals);

  const yAt = (x: number) => intercept + slope * x;

  return (
    <Canvas caption={`ŷ = ${slope}·x + ${intercept}`}>
      {[0, 25, 50, 75, 100].map((tick) => (
        <g key={tick}>
          <path d={`M${X0} ${sy(tick)} H${X1}`} stroke={C.line} strokeWidth={1} opacity={0.55} />
          <text x={X0 - 14} y={sy(tick) + 4} textAnchor="end" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
            {tick}
          </text>
        </g>
      ))}

      {[0, 2, 4, 6, 8, 10].map((tick) => (
        <text key={tick} x={sx(tick)} y={Y0 + 24} textAnchor="middle" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
          {tick}
        </text>
      ))}

      <path d={`M${X0} ${Y1 - 18} V${Y0}`} stroke={C.muted} strokeWidth={1.4} />
      <path d={`M${X0} ${Y0} H${X1 + 16}`} stroke={C.muted} strokeWidth={1.4} />
      <text x={X1 + 18} y={Y0 + 5} fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
        size
      </text>
      <text x={X0 - 4} y={Y1 - 26} fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
        price
      </text>

      {showResiduals
        ? POINTS.map(([x, y], i) => (
            <path
              key={`r${i}`}
              d={`M${sx(x)} ${sy(y)} V${sy(yAt(x))}`}
              stroke={C.amber}
              strokeWidth={2}
              strokeDasharray="4 4"
            />
          ))
        : null}

      <path
        d={`M${sx(0)} ${sy(yAt(0))} L${sx(10)} ${sy(yAt(10))}`}
        stroke={C.accent}
        strokeWidth={3}
        strokeLinecap="round"
      />

      {POINTS.map(([x, y], i) => (
        <circle key={i} cx={sx(x)} cy={sy(y)} r={6} fill={C.paper} stroke={C.ink} strokeWidth={2} />
      ))}

      <g>
        <rect x={X1 - 150} y={Y1 - 6} width={150} height={38} rx={9} fill={C.accentSoft} />
        <text x={X1 - 75} y={Y1 + 20} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={C.accent}>
          {showResiduals ? "gaps = residuals" : "2 parameters"}
        </text>
      </g>
    </Canvas>
  );
}
