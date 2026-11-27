"use client";

import { C, Canvas, FONT } from "./Canvas";

const SEGMENTS = [
  { label: "Network", ms: 40, color: C.line },
  { label: "ASR", ms: 150, color: C.accent },
  { label: "LLM first token", ms: 300, color: C.amber },
  { label: "TTS first chunk", ms: 150, color: C.accent },
  { label: "Network", ms: 40, color: C.line },
];

const TOTAL = SEGMENTS.reduce((n, s) => n + s.ms, 0);
const BUDGET = 800;
const X0 = 90;
const WIDTH = 720;

export function LatencyBudget({ p }: { p: Record<string, unknown> }) {
  const highlight = Number(p.highlight ?? 2);
  let cursor = X0;

  return (
    <Canvas caption={`time to first audio ≈ ${TOTAL}ms · budget ${BUDGET}ms`}>
      <text x={450} y={84} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        TIME TO FIRST AUDIO
      </text>

      {SEGMENTS.map((seg, i) => {
        const w = (seg.ms / BUDGET) * WIDTH;
        const x = cursor;
        cursor += w;
        const active = i === highlight;
        return (
          <g key={`${seg.label}-${i}`}>
            <rect
              x={x}
              y={170}
              width={Math.max(2, w - 2)}
              height={58}
              rx={5}
              fill={seg.color}
              opacity={active ? 0.95 : 0.45}
              stroke={active ? C.ink : "transparent"}
              strokeWidth={1.5}
            />
            <text x={x + Math.max(2, w - 2) / 2} y={204} textAnchor="middle" fontSize={9.5} fontFamily={FONT.mono} fill={active ? C.paper : C.ink}>
              {seg.ms}
            </text>
          </g>
        );
      })}

      <path d={`M${X0} 150 V246`} stroke={C.muted} strokeWidth={1.4} />
      <path d={`M${X0 + WIDTH} 150 V246`} stroke={C.good} strokeWidth={1.6} strokeDasharray="5 5" />
      <text x={X0 + WIDTH} y={142} textAnchor="end" fontSize={10} fontFamily={FONT.mono} fill={C.good}>
        {BUDGET}ms — conversation starts to feel wrong
      </text>
      <text x={X0} y={264} fontSize={10} fontFamily={FONT.mono} fill={C.muted}>
        0ms
      </text>

      {SEGMENTS.map((seg, i) => {
        const y = 320 + i * 34;
        return (
          <g key={`legend-${i}`}>
            <circle cx={X0 + 6} cy={y - 4} r={5} fill={seg.color} opacity={i === highlight ? 1 : 0.6} />
            <text x={X0 + 20} y={y} fontSize={11.5} fontFamily={FONT.mono} fill={i === highlight ? C.ink : C.muted}>
              {seg.label}
            </text>
            <text x={300} y={y} fontSize={11.5} fontFamily={FONT.mono} fill={i === highlight ? C.ink : C.muted}>
              {seg.ms}ms
            </text>
          </g>
        );
      })}

      <g>
        <rect x={420} y={300} width={400} height={132} rx={10} fill={C.accentSoft} opacity={0.55} />
        <text x={442} y={328} fontSize={11} fontFamily={FONT.mono} fill={C.accent}>
          total {TOTAL}ms
        </text>
        <text x={442} y={356} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
          Every hop is one round trip. Colocate the services,
        </text>
        <text x={442} y={378} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
          stream the first chunk, and measure time-to-first-audio
        </text>
        <text x={442} y={400} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
          rather than total generation time.
        </text>
      </g>
    </Canvas>
  );
}
