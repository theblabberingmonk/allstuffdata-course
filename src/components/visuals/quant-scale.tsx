"use client";

import { C, Canvas, FONT } from "./Canvas";

const LEVELS = [
  { bits: "fp32", gb: 28, quality: "baseline", tone: C.ink },
  { bits: "bf16", gb: 14, quality: "near-lossless", tone: C.accent },
  { bits: "int8", gb: 7, quality: "tiny drop", tone: C.good },
  { bits: "4-bit", gb: 3.5, quality: "task-dependent", tone: C.amber },
];

const BASE = 420;
const SCALE = 11;

export function QuantScale({ p }: { p: Record<string, unknown> }) {
  const highlight = Number(p.highlight ?? 3);

  return (
    <Canvas caption="7B parameters · memory falls roughly with bits per weight">
      <text x={450} y={78} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        QUANTISATION · 7B MODEL
      </text>

      {LEVELS.map((level, i) => {
        const x = 140 + i * 176;
        const h = level.gb * SCALE;
        const active = i === highlight;
        return (
          <g key={level.bits}>
            <rect
              x={x}
              y={BASE - h}
              width={100}
              height={h}
              rx={6}
              fill={level.tone}
              opacity={active ? 0.9 : 0.35}
            />
            <text x={x + 50} y={BASE - h - 14} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={active ? C.ink : C.muted}>
              {level.gb}GB
            </text>
            <text x={x + 50} y={BASE + 26} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={active ? C.ink : C.muted}>
              {level.bits}
            </text>
            <text x={x + 50} y={BASE + 46} textAnchor="middle" fontSize={9.5} fontFamily={FONT.sans} fill={C.muted}>
              {level.quality}
            </text>
          </g>
        );
      })}

      <path d={`M112 ${BASE} H820`} stroke={C.muted} strokeWidth={1.4} />

      <g>
        <rect x={140} y={478} width={300} height={40} rx={9} fill={C.accentSoft} />
        <text x={290} y={503} textAnchor="middle" fontSize={10.5} fontFamily={FONT.mono} fill={C.accent}>
          4-bit is 8× smaller than fp32
        </text>
      </g>

      <text x={470} y={503} fontSize={10.5} fontFamily={FONT.sans} fill={C.muted}>
        Smaller weights also mean fewer bytes moved per token.
      </text>
      <text x={470} y={524} fontSize={10.5} fontFamily={FONT.sans} fill={C.muted}>
        Always re-run your own eval after quantising.
      </text>
    </Canvas>
  );
}
