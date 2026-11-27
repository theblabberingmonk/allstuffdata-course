"use client";

import { C, Canvas, FONT } from "./Canvas";

const STAGES = ["Data", "Train", "Evaluate", "Deploy", "Monitor"];

export function MlPipeline({ p }: { p: Record<string, unknown> }) {
  const stage = Number(p.stage ?? p.highlight ?? 1);

  return (
    <Canvas caption="a pipeline is reproducible when rerunning it on the same inputs gives the same output">
      <text x={450} y={78} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        TRAINING PIPELINE
      </text>

      {STAGES.map((label, i) => {
        const x = 40 + i * 168;
        const active = i === stage;
        return (
          <g key={label}>
            <rect
              x={x}
              y={220}
              width={140}
              height={86}
              rx={12}
              fill={active ? C.accentSoft : C.paper}
              stroke={active ? C.accent : C.line}
              strokeWidth={active ? 2 : 1.2}
            />
            <text x={x + 70} y={252} textAnchor="middle" fontSize={9} fontFamily={FONT.mono} fill={C.muted}>
              {String(i + 1).padStart(2, "0")}
            </text>
            <text x={x + 70} y={278} textAnchor="middle" fontSize={12.5} fontWeight={600} fontFamily={FONT.sans} fill={C.ink}>
              {label}
            </text>
            {i < STAGES.length - 1 ? (
              <path
                d={`M${x + 140} 263 h18`}
                stroke={C.muted}
                strokeWidth={1.4}
                markerEnd="url(#mlp-arrow)"
              />
            ) : null}
          </g>
        );
      })}

      <path
        d={`M${800} 306 V356 H${120} V306`}
        fill="none"
        stroke={C.amber}
        strokeWidth={1.6}
        strokeDasharray="6 5"
        markerEnd="url(#mlp-arrow)"
      />
      <text x={450} y={344} textAnchor="middle" fontSize={10} fontFamily={FONT.mono} fill={C.amber}>
        drift and feedback loop back into data
      </text>

      <g>
        <rect x={40} y={386} width={380} height={100} rx={10} fill={C.paper} stroke={C.line} />
        <text x={58} y={412} fontSize={10} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.08em">
          EACH STAGE WRITES AN ARTEFACT
        </text>
        <text x={58} y={436} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
          dataset snapshot · checkpoint · eval report
        </text>
        <text x={58} y={458} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
          image digest · monitoring config
        </text>
      </g>

      <g>
        <rect x={444} y={386} width={416} height={100} rx={10} fill={C.accentSoft} opacity={0.55} />
        <text x={462} y={412} fontSize={10} fontFamily={FONT.mono} fill={C.accent} letterSpacing="0.08em">
          FAILURE IS A STOP, NOT A WARNING
        </text>
        <text x={462} y={436} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
          A failed validation must not train on garbage.
        </text>
        <text x={462} y={458} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
          Retry transient errors; never retry a bad schema.
        </text>
      </g>

      <defs>
        <marker id="mlp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
        </marker>
      </defs>
    </Canvas>
  );
}
