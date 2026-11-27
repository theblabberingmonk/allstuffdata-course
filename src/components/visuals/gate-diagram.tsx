"use client";

import { C, Canvas, FONT } from "./Canvas";

export function GateDiagram({ p }: { p: Record<string, unknown> }) {
  const pass = p.pass !== false;
  const checks = ["task score", "schema validity", "safety suite", "latency + cost"];

  return (
    <Canvas caption="a candidate that fails any gate never reaches users">
      <defs>
        <marker id="gd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
        </marker>
        <marker id="gd-arrow-good" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.good} />
        </marker>
        <marker id="gd-arrow-bad" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.bad} />
        </marker>
      </defs>

      <text x={450} y={78} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        EVALUATION GATE
      </text>

      <g>
        <rect x={60} y={220} width={150} height={80} rx={12} fill={C.paper} stroke={C.line} />
        <text x={135} y={250} textAnchor="middle" fontSize={9.5} fontFamily={FONT.mono} fill={C.muted}>
          CANDIDATE
        </text>
        <text x={135} y={276} textAnchor="middle" fontSize={13} fontFamily={FONT.mono} fill={C.ink}>
          model + prompt
        </text>
      </g>

      <path d="M210 260 H286" stroke={C.muted} strokeWidth={1.5} markerEnd="url(#gd-arrow)" />

      <g>
        <rect x={296} y={170} width={250} height={180} rx={14} fill={C.paper} stroke={C.accent} strokeWidth={1.6} />
        <text x={316} y={200} fontSize={9.5} fontFamily={FONT.mono} fill={C.accent} letterSpacing="0.08em">
          EVAL SUITE
        </text>
        {checks.map((check, i) => {
          const ok = pass || i < 3;
          return (
            <g key={check}>
              <path
                d={`M316 ${222 + i * 30} l4 4 l8 -9`}
                stroke={ok ? C.good : C.bad}
                strokeWidth={2}
                fill="none"
                strokeLinecap="round"
              />
              <text x={338} y={228 + i * 30} fontSize={11.5} fontFamily={FONT.sans} fill={C.ink}>
                {check}
              </text>
            </g>
          );
        })}
        <text x={316} y={334} fontSize={10} fontFamily={FONT.sans} fill={C.muted}>
          frozen dataset · versioned rubric
        </text>
      </g>

      <path d="M546 260 H616" stroke={C.muted} strokeWidth={1.5} markerEnd="url(#gd-arrow)" />

      <g>
        <rect x={626} y={220} width={130} height={80} rx={12} fill={C.paper} stroke={C.line} />
        <text x={691} y={250} textAnchor="middle" fontSize={9.5} fontFamily={FONT.mono} fill={C.muted}>
          THRESHOLD
        </text>
        <text x={691} y={276} textAnchor="middle" fontSize={14} fontFamily={FONT.mono} fill={C.ink}>
          ≥ baseline
        </text>
      </g>

      <path
        d={`M756 246 Q790 200 800 168`}
        stroke={C.good}
        strokeWidth={1.7}
        fill="none"
        markerEnd="url(#gd-arrow-good)"
      />
      <text x={800} y={150} textAnchor="middle" fontSize={10} fontFamily={FONT.mono} fill={C.good}>
        DEPLOY
      </text>

      <path
        d={`M756 276 Q790 320 800 352`}
        stroke={C.bad}
        strokeWidth={1.7}
        fill="none"
        markerEnd="url(#gd-arrow-bad)"
      />
      <text x={800} y={378} textAnchor="middle" fontSize={10} fontFamily={FONT.mono} fill={C.bad}>
        BLOCK
      </text>

      <text x={450} y={452} textAnchor="middle" fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
        deploy behind a flag · keep the previous model loadable · roll back by routing
      </text>
    </Canvas>
  );
}
