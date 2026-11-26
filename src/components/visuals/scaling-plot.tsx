"use client";

import { C, Canvas, FONT } from "./Canvas";

const POINTS = [
  { label: "1B", x: 1.0, y: 2.95 },
  { label: "7B", x: 3.0, y: 2.36 },
  { label: "70B", x: 5.0, y: 1.98 },
  { label: "400B", x: 6.6, y: 1.79 },
];

const X_MIN = 0;
const X_MAX = 7.4;
const Y_MIN = 1.5;
const Y_MAX = 3.2;

const sx = (x: number) => 110 + ((x - X_MIN) / (X_MAX - X_MIN)) * 700;
const sy = (y: number) => 440 - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * 330;

export function ScalingPlot({ p }: { p: Record<string, unknown> }) {
  const highlight = Number(p.highlight ?? -1);
  const showLine = p.showLine !== false;

  return (
    <Canvas caption="loss falls predictably as compute grows — that is why scale works">
      {[1.5, 2, 2.5, 3].map((tick) => (
        <g key={tick}>
          <path d={`M${sx(X_MIN)} ${sy(tick)} H${sx(X_MAX)}`} stroke={C.line} opacity={0.5} />
          <text x={sx(X_MIN) - 14} y={sy(tick) + 4} textAnchor="end" fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
            {tick.toFixed(1)}
          </text>
        </g>
      ))}

      <path d={`M${sx(X_MIN)} ${sy(Y_MIN)} H${sx(X_MAX)}`} stroke={C.muted} strokeWidth={1.4} />
      <path d={`M${sx(X_MIN)} ${sy(Y_MIN)} V${sy(Y_MAX) + 14}`} stroke={C.muted} strokeWidth={1.4} />
      <text x={sx(X_MAX)} y={sy(Y_MIN) + 26} textAnchor="end" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
        compute (log)
      </text>
      <text x={sx(X_MIN) - 8} y={sy(Y_MAX) - 14} textAnchor="end" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
        loss
      </text>

      {showLine ? (
        <path
          d={POINTS.map((pt, i) => `${i === 0 ? "M" : "L"}${sx(pt.x)} ${sy(pt.y)}`).join(" ")}
          fill="none"
          stroke={C.accent}
          strokeWidth={2.4}
          strokeDasharray="6 5"
          opacity={0.7}
        />
      ) : null}

      {POINTS.map((pt, i) => {
        const active = i === highlight;
        return (
          <g key={pt.label}>
            {active ? <circle cx={sx(pt.x)} cy={sy(pt.y)} r={16} fill={C.accent} opacity={0.14} /> : null}
            <circle
              cx={sx(pt.x)}
              cy={sy(pt.y)}
              r={active ? 8 : 5.5}
              fill={active ? C.accent : C.paper}
              stroke={active ? C.accent : C.ink}
              strokeWidth={2}
            />
            <text
              x={sx(pt.x)}
              y={sy(pt.y) - 18}
              textAnchor="middle"
              fontSize={active ? 12 : 10.5}
              fontFamily={FONT.mono}
              fill={active ? C.accent : C.muted}
            >
              {pt.label}
            </text>
          </g>
        );
      })}

      <g>
        <rect x={560} y={100} width={270} height={58} rx={10} fill={C.paper} stroke={C.line} />
        <text x={578} y={124} fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
          loss ≈ a · compute^(−b)
        </text>
        <text x={578} y={144} fontSize={10.5} fontFamily={FONT.sans} fill={C.muted}>
          a straight line on log-log axes
        </text>
      </g>
    </Canvas>
  );
}
