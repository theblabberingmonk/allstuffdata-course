"use client";

import { C, Canvas, FONT } from "./Canvas";

const STAGES = [
  { title: "Pretrain", data: "trillions of tokens", goal: "next-token prediction", color: C.ink },
  { title: "SFT", data: "thousands of demos", goal: "imitate the format", color: C.accent },
  { title: "Preference", data: "ranked pairs", goal: "RLHF / DPO", color: C.amber },
  { title: "Reasoning RL", data: "verifiable tasks", goal: "reward correctness", color: C.good },
];

export function TrainingStages({ p }: { p: Record<string, unknown> }) {
  const stage = Number(p.stage ?? p.highlight ?? 0);

  return (
    <Canvas caption="each stage changes the data and the objective, not the architecture">
      <text x={450} y={78} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        POST-TRAINING PIPELINE
      </text>

      {STAGES.map((s, i) => {
        const x = 50 + i * 212;
        const active = i === stage;
        return (
          <g key={s.title}>
            <rect
              x={x}
              y={148}
              width={186}
              height={164}
              rx={14}
              fill={active ? C.accentSoft : C.paper}
              stroke={active ? C.accent : C.line}
              strokeWidth={active ? 2 : 1.3}
            />
            <rect x={x + 18} y={168} width={30} height={4} rx={2} fill={s.color} opacity={0.8} />
            <text x={x + 18} y={202} fontSize={15} fontWeight={600} fontFamily={FONT.sans} fill={C.ink}>
              {s.title}
            </text>
            <text x={x + 18} y={232} fontSize={10} fontFamily={FONT.mono} fill={C.muted}>
              DATA
            </text>
            <text x={x + 18} y={250} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
              {s.data}
            </text>
            <text x={x + 18} y={278} fontSize={10} fontFamily={FONT.mono} fill={C.muted}>
              OBJECTIVE
            </text>
            <text x={x + 18} y={296} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
              {s.goal}
            </text>

            {i < STAGES.length - 1 ? (
              <g stroke={C.muted} strokeWidth={1.5} fill="none">
                <path d={`M${x + 190} 230 h14`} />
                <path d={`M${x + 198} 224 l7 6 l-7 6`} />
              </g>
            ) : null}
          </g>
        );
      })}

      <g>
        <rect x={50} y={352} width={806} height={72} rx={10} fill={C.accentSoft} opacity={0.45} />
        <text x={70} y={378} fontSize={10.5} fontFamily={FONT.mono} fill={C.accent}>
          THE BASE MODEL IS FROZEN IN SPIRIT, NOT IN CODE
        </text>
        <text x={70} y={402} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
          Each stage starts from the previous checkpoint. Most capability comes from pretraining; most behaviour comes from here.
        </text>
      </g>

      <text x={450} y={470} textAnchor="middle" fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
        You can skip stages. You cannot skip the data.
      </text>
    </Canvas>
  );
}
