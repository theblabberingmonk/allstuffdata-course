"use client";

import { C, Canvas, FONT } from "./Canvas";

const PHASES = [
  { key: "forward", label: "Forward", sub: "predict the batch" },
  { key: "loss", label: "Loss", sub: "score the error" },
  { key: "backward", label: "Backward", sub: "assign the blame" },
  { key: "update", label: "Update", sub: "nudge the weights" },
];

const BOX = { w: 196, h: 84 };

const POS = [
  { x: 352, y: 128 },
  { x: 556, y: 258 },
  { x: 352, y: 388 },
  { x: 148, y: 258 },
];

const ARROWS = [
  "M552 176 Q624 200 652 250",
  "M652 350 Q624 400 552 424",
  "M348 424 Q276 400 248 350",
  "M248 250 Q276 200 348 176",
];

export function TrainingLoop({ p }: { p: Record<string, unknown> }) {
  const phase = Number(p.phase ?? 0);
  const epoch = Number(p.epoch ?? 1);
  const batch = Number(p.batch ?? 1);
  const loss = Number(p.loss ?? 1);

  return (
    <Canvas caption="one circle, repeated for months">
      <defs>
        <marker id="tl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
        </marker>
        <marker id="tl-arrow-on" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.accent} />
        </marker>
      </defs>

      {ARROWS.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={i === phase || i === (phase + 3) % 4 ? C.accent : C.muted}
          strokeWidth={i === phase ? 2.4 : 1.4}
          strokeDasharray={i === phase ? undefined : "5 6"}
          markerEnd={i === phase ? "url(#tl-arrow-on)" : "url(#tl-arrow)"}
          opacity={i === phase ? 1 : 0.5}
        />
      ))}

      <circle cx={450} cy={300} r={62} fill={C.paper} stroke={C.line} />
      <text x={450} y={288} textAnchor="middle" fontSize={11} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.08em">
        LOSS
      </text>
      <text x={450} y={318} textAnchor="middle" fontSize={26} fontFamily={FONT.mono} fontWeight={600} fill={C.ink}>
        {loss.toFixed(2)}
      </text>
      <text x={450} y={338} textAnchor="middle" fontSize={10.5} fontFamily={FONT.sans} fill={C.muted}>
        epoch {epoch} · batch {batch}
      </text>

      {PHASES.map((ph, i) => {
        const pos = POS[i];
        const active = i === phase;
        const done = i < phase;
        return (
          <g key={ph.key}>
            <rect
              x={pos.x}
              y={pos.y}
              width={BOX.w}
              height={BOX.h}
              rx={14}
              fill={active ? C.accentSoft : C.paper}
              stroke={active ? C.accent : C.line}
              strokeWidth={active ? 2 : 1.3}
              opacity={!active && !done ? 0.55 : 1}
            />
            <text
              x={pos.x + 18}
              y={pos.y + 30}
              fontSize={10}
              fontFamily={FONT.mono}
              fill={active ? C.accent : C.muted}
              letterSpacing="0.1em"
            >
              {`0${i + 1}`}
            </text>
            <text
              x={pos.x + 18}
              y={pos.y + 54}
              fontSize={16}
              fontWeight={600}
              fontFamily={FONT.sans}
              fill={C.ink}
            >
              {ph.label}
            </text>
            <text x={pos.x + 18} y={pos.y + 72} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
              {ph.sub}
            </text>
            {done ? (
              <g>
                <circle cx={pos.x + BOX.w - 22} cy={pos.y + 22} r={8} fill={C.good} opacity={0.15} />
                <path
                  d={`M${pos.x + BOX.w - 26} ${pos.y + 22} l3 3 l6 -6`}
                  stroke={C.good}
                  strokeWidth={1.8}
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            ) : null}
            {active ? (
              <text
                x={pos.x + BOX.w - 16}
                y={pos.y + 72}
                textAnchor="end"
                fontSize={10}
                fontFamily={FONT.mono}
                fill={C.accent}
              >
                now
              </text>
            ) : null}
          </g>
        );
      })}
    </Canvas>
  );
}
