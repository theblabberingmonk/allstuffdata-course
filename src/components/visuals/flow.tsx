"use client";

import { C, Canvas, FONT } from "./Canvas";

const DEFAULT = ["Input", "Transform", "Output"];

export function Flow({ p }: { p: Record<string, unknown> }) {
  const stages = Array.isArray(p.stages) ? (p.stages as string[]).slice(0, 3) : DEFAULT;
  const labels = [0, 1, 2].map((i) => stages[i] ?? DEFAULT[i]);
  const highlight = Number(p.highlight ?? 1);
  const note = typeof p.note === "string" ? p.note : null;
  const title = typeof p.title === "string" ? p.title : "PROCESS";

  return (
    <Canvas caption={note ?? "one step feeds the next"}>
      <text x={450} y={92} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        {title.toUpperCase()}
      </text>

      {labels.map((label, i) => {
        const x = 74 + i * 262;
        const active = i === highlight;
        return (
          <g key={label + i}>
            <rect
              x={x}
              y={196}
              width={226}
              height={140}
              rx={16}
              fill={active ? C.accentSoft : C.paper}
              stroke={active ? C.accent : C.line}
              strokeWidth={active ? 2 : 1.4}
              strokeDasharray={active ? undefined : "7 7"}
            />
            <text x={x + 20} y={226} fontSize={10} fontFamily={FONT.mono} fill={active ? C.accent : C.muted}>
              {String(i + 1).padStart(2, "0")}
            </text>
            <text
              x={x + 20}
              y={272}
              fontSize={17}
              fontWeight={600}
              fontFamily={FONT.sans}
              fill={active ? C.ink : C.muted}
            >
              {label}
            </text>
            <path d={`M${x + 20} ${300} H${x + 206}`} stroke={C.line} />
            <text x={x + 20} y={320} fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
              {active ? "current step" : " "}
            </text>
          </g>
        );
      })}

      {[0, 1].map((i) => (
        <g key={i} stroke={C.muted} strokeWidth={1.6} fill="none">
          <path d={`M${300 + i * 262} 266 h28`} />
          <path d={`M${320 + i * 262} 260 l8 6 l-8 6`} />
        </g>
      ))}

      <text x={450} y={396} textAnchor="middle" fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
        {note ?? "read left to right · each box is one operation"}
      </text>
    </Canvas>
  );
}
