"use client";

import { C, Canvas, FONT } from "./Canvas";

const W = 240;
const H = 236;
const Y = 158;

const CARDS = [
  {
    x: 40,
    n: "01",
    label: "Hand-written rules",
    lines: ["if / else", "authored by a person"],
    glyph: "rules" as const,
  },
  {
    x: 330,
    n: "02",
    label: "Learned model",
    lines: ["patterns found", "in labelled data"],
    glyph: "learned" as const,
  },
  {
    x: 620,
    n: "03",
    label: "Generative model",
    lines: ["learns a distribution", "then samples from it"],
    glyph: "gen" as const,
  },
];

function Glyph({ kind, x, y }: { kind: "rules" | "learned" | "gen"; x: number; y: number }) {
  if (kind === "rules") {
    return (
      <g stroke={C.muted} strokeWidth={1.6} fill="none">
        <path d={`M${x + 80} ${y} v24 M${x + 80} ${y + 24} h-46 v20 M${x + 80} ${y + 24} h46 v20`} />
        <rect x={x + 22} y={y + 44} width={24} height={16} rx={3} fill={C.paper} />
        <rect x={x + 114} y={y + 44} width={24} height={16} rx={3} fill={C.paper} />
        <circle cx={x + 80} cy={y} r={4} fill={C.muted} stroke="none" />
      </g>
    );
  }
  if (kind === "learned") {
    const pts = [
      [22, 52],
      [46, 40],
      [70, 44],
      [94, 28],
      [118, 22],
      [142, 12],
    ];
    return (
      <g>
        <path d={`M${x + 16} ${y + 58} L${x + 150} ${y + 8}`} stroke={C.accent} strokeWidth={2} />
        {pts.map(([px, py], i) => (
          <circle key={i} cx={x + px} cy={y + py} r={4} fill={C.ink} />
        ))}
      </g>
    );
  }
  return (
    <g>
      {[18, 36, 54, 72].map((h, i) => (
        <rect
          key={i}
          x={x + 24 + i * 28}
          y={y + 62 - h}
          width={16}
          height={h}
          rx={3}
          fill={i === 3 ? C.accent : C.muted}
          opacity={i === 3 ? 1 : 0.35}
        />
      ))}
      <path d={`M${x + 24} ${y + 66} H${x + 138}`} stroke={C.line} strokeWidth={1.5} />
    </g>
  );
}

export function Pipeline({ p }: { p: Record<string, unknown> }) {
  const highlight = Number(p.highlight ?? 0);

  return (
    <Canvas caption="three machines, one label">
      <text x={450} y={70} textAnchor="middle" fontSize={13} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.14em">
        WHAT PEOPLE CALL AI
      </text>

      {CARDS.map((card, i) => {
        const active = i === highlight;
        return (
          <g key={card.n} opacity={active ? 1 : 0.45}>
            <rect
              x={card.x}
              y={Y}
              width={W}
              height={H}
              rx={18}
              fill={active ? C.accentSoft : C.paper}
              stroke={active ? C.accent : C.line}
              strokeWidth={active ? 2 : 1.5}
              strokeDasharray={active ? undefined : "7 7"}
            />
            <text x={card.x + 20} y={Y + 32} fontSize={12} fontFamily={FONT.mono} fill={active ? C.accent : C.muted}>
              {card.n}
            </text>
            <text x={card.x + 20} y={Y + 66} fontSize={17} fontWeight={600} fontFamily={FONT.sans} fill={C.ink}>
              {card.label}
            </text>
            <Glyph kind={card.glyph} x={card.x} y={Y + 92} />
            {card.lines.map((line, j) => (
              <text
                key={line}
                x={card.x + 20}
                y={Y + 196 + j * 18}
                fontSize={12.5}
                fontFamily={FONT.sans}
                fill={C.muted}
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}

      {[1, 2].map((i) => (
        <g key={i} stroke={C.line} strokeWidth={1.5}>
          <path d={`M${40 + i * 290 - 24} ${Y + H / 2} h-16`} strokeDasharray="3 4" />
          <path d={`M${40 + i * 290 + 4} ${Y + H / 2 - 4} l6 4 l-6 4`} fill="none" />
        </g>
      ))}

      <text x={450} y={Y + H + 46} textAnchor="middle" fontSize={13} fontFamily={FONT.sans} fill={C.muted}>
        same word · different machinery · different failure modes
      </text>
    </Canvas>
  );
}
