"use client";

import { C, Canvas, FONT } from "./Canvas";

const BOXES = [
  { key: "f", x: 96, name: "f", rule: "u = 2x + 1", local: "df/dx = 2" },
  { key: "g", x: 372, name: "g", rule: "y = u²", local: "dg/df = 2u" },
  { key: "h", x: 648, name: "h", rule: "z = y / 4", local: "dh/dg = 0.25" },
];

const BOX_W = 156;
const BOX_Y = 196;
const BOX_H = 104;

export function Chain({ p }: { p: Record<string, unknown> }) {
  const stage = Number(p.stage ?? 0);
  const showDerivatives = Boolean(p.showDerivatives);

  return (
    <Canvas caption={showDerivatives ? "dy/dx = 2 · 2u · 0.25 = u = 2x + 1" : "the output of one machine is the input of the next"}>
      <defs>
        <marker id="ch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
        </marker>
      </defs>

      <text x={450} y={110} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        COMPOSITION
      </text>

      <circle cx={62} cy={BOX_Y + BOX_H / 2} r={22} fill={C.paper} stroke={C.muted} strokeWidth={1.5} />
      <text x={62} y={BOX_Y + BOX_H / 2 + 5} textAnchor="middle" fontSize={15} fontFamily={FONT.mono} fill={C.ink}>
        x
      </text>

      {BOXES.map((box, i) => {
        const active = i === stage;
        const done = i < stage;
        return (
          <g key={box.key}>
            <rect
              x={box.x}
              y={BOX_Y}
              width={BOX_W}
              height={BOX_H}
              rx={14}
              fill={active ? C.accentSoft : C.paper}
              stroke={active ? C.accent : C.line}
              strokeWidth={active ? 2 : 1.4}
              opacity={!active && !done && stage < 3 ? 0.6 : 1}
            />
            <text
              x={box.x + 18}
              y={BOX_Y + 38}
              fontSize={22}
              fontStyle="italic"
              fontFamily={FONT.sans}
              fill={active ? C.accent : C.ink}
            >
              {box.name}
            </text>
            <text x={box.x + 18} y={BOX_Y + 68} fontSize={12} fontFamily={FONT.mono} fill={C.muted}>
              {box.rule}
            </text>
            <text x={box.x + 18} y={BOX_Y + 90} fontSize={11} fontFamily={FONT.mono} fill={active ? C.accent : C.muted}>
              {box.local}
            </text>
          </g>
        );
      })}

      <path d={`M84 ${BOX_Y + BOX_H / 2} H${BOXES[0].x - 12}`} stroke={C.muted} strokeWidth={1.5} markerEnd="url(#ch-arrow)" />
      {[0, 1].map((i) => (
        <path
          key={i}
          d={`M${BOXES[i].x + BOX_W + 10} ${BOX_Y + BOX_H / 2} H${BOXES[i + 1].x - 12}`}
          stroke={C.muted}
          strokeWidth={1.5}
          markerEnd="url(#ch-arrow)"
        />
      ))}
      <path
        d={`M${BOXES[2].x + BOX_W + 10} ${BOX_Y + BOX_H / 2} H810`}
        stroke={C.muted}
        strokeWidth={1.5}
        markerEnd="url(#ch-arrow)"
      />
      <circle cx={836} cy={BOX_Y + BOX_H / 2} r={22} fill={C.accentSoft} stroke={C.accent} strokeWidth={1.5} />
      <text x={836} y={BOX_Y + BOX_H / 2 + 5} textAnchor="middle" fontSize={15} fontFamily={FONT.mono} fill={C.accent}>
        z
      </text>

      {showDerivatives ? (
        <g>
          {[
            { x: 200, label: "× 2" },
            { x: 476, label: "× 2u" },
            { x: 752, label: "× 0.25" },
          ].map((d) => (
            <text key={d.x} x={d.x} y={BOX_Y + BOX_H + 34} textAnchor="middle" fontSize={13} fontFamily={FONT.mono} fill={C.amber}>
              {d.label}
            </text>
          ))}
          <path
            d={`M150 ${BOX_Y + BOX_H + 58} H760`}
            stroke={C.amber}
            strokeWidth={1.4}
            strokeDasharray="5 6"
            opacity={0.7}
          />
          <text x={450} y={BOX_Y + BOX_H + 90} textAnchor="middle" fontSize={12.5} fontFamily={FONT.sans} fill={C.muted}>
            multiply the local rates → one global rate
          </text>
        </g>
      ) : null}

      {stage === 3 ? (
        <g>
          <rect x={300} y={92} width={300} height={40} rx={9} fill={C.accentSoft} />
          <text x={450} y={117} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={C.accent}>
            forward pass ↓ then backward pass ↑
          </text>
        </g>
      ) : null}
    </Canvas>
  );
}
