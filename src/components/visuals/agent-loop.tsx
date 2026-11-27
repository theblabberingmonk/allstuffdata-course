"use client";

import { C, Canvas, FONT } from "./Canvas";

const NODES = [
  { id: "goal", label: "Goal", x: 355, y: 96, w: 190 },
  { id: "model", label: "Model decides", x: 630, y: 252, w: 190 },
  { id: "tool", label: "Tool runs", x: 355, y: 408, w: 190 },
  { id: "obs", label: "Observation", x: 80, y: 252, w: 190 },
];

export function AgentLoop({ p }: { p: Record<string, unknown> }) {
  const stage = Number(p.stage ?? p.highlight ?? 1);
  const memory = p.memory !== false;
  const guard = p.guard !== false;

  return (
    <Canvas caption="the model's output becomes its next input — that loop is the agent">
      <defs>
        <marker id="al-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
        </marker>
        <marker id="al-arrow-on" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.accent} />
        </marker>
      </defs>

      <text x={450} y={54} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        THE AGENT LOOP
      </text>

      <circle cx={450} cy={272} r={58} fill={C.accentSoft} stroke={C.accent} strokeWidth={1.2} />
      <text x={450} y={266} textAnchor="middle" fontSize={10} fontFamily={FONT.mono} fill={C.accent}>
        REPEAT
      </text>
      <text x={450} y={286} textAnchor="middle" fontSize={9.5} fontFamily={FONT.sans} fill={C.muted}>
        until done
      </text>

      {NODES.map((node, i) => {
        const active = i === stage;
        return (
          <g key={node.id}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height={72}
              rx={14}
              fill={active ? C.accentSoft : C.paper}
              stroke={active ? C.accent : C.line}
              strokeWidth={active ? 2 : 1.4}
              strokeDasharray={active ? undefined : "6 6"}
            />
            <text x={node.x + 18} y={node.y + 30} fontSize={9.5} fontFamily={FONT.mono} fill={active ? C.accent : C.muted}>
              {String(i + 1).padStart(2, "0")}
            </text>
            <text x={node.x + 18} y={node.y + 54} fontSize={15} fontWeight={600} fontFamily={FONT.sans} fill={C.ink}>
              {node.label}
            </text>
          </g>
        );
      })}

      {[
        "M545 150 Q690 178 712 240",
        "M712 336 Q690 398 545 426",
        "M355 426 Q210 398 188 336",
        "M188 240 Q210 178 355 150",
      ].map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={i === stage ? C.accent : C.muted}
          strokeWidth={i === stage ? 2.4 : 1.5}
          markerEnd={i === stage ? "url(#al-arrow-on)" : "url(#al-arrow)"}
          opacity={i === stage ? 1 : 0.55}
        />
      ))}

      {memory ? (
        <g>
          <rect x={636} y={104} width={148} height={34} rx={8} fill={C.paper} stroke={C.line} />
          <text x={710} y={126} textAnchor="middle" fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
            memory
          </text>
        </g>
      ) : null}
      {guard ? (
        <g>
          <rect x={116} y={436} width={148} height={34} rx={8} fill={C.paper} stroke={C.line} />
          <text x={190} y={458} textAnchor="middle" fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
            guardrails
          </text>
        </g>
      ) : null}

      <text x={450} y={500} textAnchor="middle" fontSize={11} fontFamily={FONT.mono} fill={C.muted}>
        goal → action → observation → repeat
      </text>
    </Canvas>
  );
}
