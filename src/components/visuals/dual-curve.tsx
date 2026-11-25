"use client";

import { C, Canvas, FONT } from "./Canvas";

const EPOCHS = 40;
const X0 = 100;
const X1 = 780;
const Y0 = 460;
const Y1 = 80;
const LOSS_MAX = 0.8;

const sx = (e: number) => X0 + (e / EPOCHS) * (X1 - X0);
const sy = (l: number) => Y0 - (Math.min(l, LOSS_MAX) / LOSS_MAX) * (Y0 - Y1);

const train = (e: number) => 0.02 + 0.72 * Math.exp(-e / 4.2);
const val = (e: number) => 0.075 + 0.55 * Math.exp(-e / 5.2) + 0.00027 * e * e;

const BEST_EPOCH = 14;

function pathFor(fn: (e: number) => number) {
  return Array.from({ length: 81 }, (_, i) => {
    const e = (i / 80) * EPOCHS;
    return `${i === 0 ? "M" : "L"}${sx(e).toFixed(1)} ${sy(fn(e)).toFixed(1)}`;
  }).join(" ");
}

export function DualCurve({ p }: { p: Record<string, unknown> }) {
  const epoch = Number(p.epoch ?? 0);
  const showBest = Boolean(p.showBest);

  return (
    <Canvas caption="the gap between the two curves is the whole story">
      {[0, 0.2, 0.4, 0.6, 0.8].map((tick) => (
        <g key={tick}>
          <path d={`M${X0} ${sy(tick)} H${X1}`} stroke={C.line} opacity={0.5} />
          <text x={X0 - 14} y={sy(tick) + 4} textAnchor="end" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
            {tick.toFixed(1)}
          </text>
        </g>
      ))}

      {[0, 10, 20, 30, 40].map((tick) => (
        <text key={tick} x={sx(tick)} y={Y0 + 24} textAnchor="middle" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
          {tick}
        </text>
      ))}

      <path d={`M${X0} ${Y0} H${X1 + 14}`} stroke={C.muted} strokeWidth={1.4} />
      <text x={X1 + 22} y={Y0 + 4} fontSize={11.5} fontFamily={FONT.sans} fill={C.muted}>
        epochs
      </text>
      <text x={X0 - 8} y={Y1 - 26} fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
        loss
      </text>

      {showBest ? (
        <g>
          <path d={`M${sx(BEST_EPOCH)} ${Y1} V${Y0}`} stroke={C.good} strokeWidth={1.6} strokeDasharray="5 5" />
          <text x={sx(BEST_EPOCH) + 8} y={Y1 + 14} fontSize={10.5} fontFamily={FONT.mono} fill={C.good}>
            stop here
          </text>
          <circle cx={sx(BEST_EPOCH)} cy={sy(val(BEST_EPOCH))} r={5} fill={C.good} stroke={C.paper} strokeWidth={2} />
        </g>
      ) : null}

      <path d={pathFor(train)} fill="none" stroke={C.accent} strokeWidth={2.6} strokeLinecap="round" />
      <path d={pathFor(val)} fill="none" stroke={C.amber} strokeWidth={2.6} strokeLinecap="round" />

      <g>
        <path d={`M${sx(epoch)} ${Y1} V${Y0}`} stroke={C.muted} strokeWidth={1.3} strokeDasharray="3 5" />
        <circle cx={sx(epoch)} cy={sy(train(epoch))} r={5.5} fill={C.accent} />
        <circle cx={sx(epoch)} cy={sy(val(epoch))} r={5.5} fill={C.amber} />
      </g>

      <g>
        <rect x={560} y={96} width={222} height={74} rx={12} fill={C.paper} stroke={C.line} />
        <circle cx={580} cy={122} r={5} fill={C.accent} />
        <text x={594} y={126} fontSize={12} fontFamily={FONT.sans} fill={C.ink}>
          training loss
        </text>
        <circle cx={580} cy={146} r={5} fill={C.amber} />
        <text x={594} y={150} fontSize={12} fontFamily={FONT.sans} fill={C.ink}>
          validation loss
        </text>
      </g>

      <text x={106} y={Y1 + 18} fontSize={11.5} fontFamily={FONT.mono} fill={C.muted}>
        epoch {epoch} · train {train(epoch).toFixed(3)} · val {val(epoch).toFixed(3)}
      </text>
    </Canvas>
  );
}
