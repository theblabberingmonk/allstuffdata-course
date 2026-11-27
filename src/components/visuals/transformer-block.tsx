"use client";

import { C, Canvas, FONT } from "./Canvas";

const BLOCKS = [
  { label: "x (residual stream)", kind: "io" },
  { label: "RMSNorm", kind: "norm" },
  { label: "Self-attention", kind: "attn" },
  { label: "+ residual", kind: "add" },
  { label: "RMSNorm", kind: "norm" },
  { label: "MLP (SwiGLU)", kind: "mlp" },
  { label: "+ residual", kind: "add" },
];

const BOX_H = 44;
const GAP = 16;
const X = 320;
const W = 260;
const Y0 = 92;

export function TransformerBlock({ p }: { p: Record<string, unknown> }) {
  const stage = Number(p.stage ?? p.highlight ?? 2);

  return (
    <Canvas caption="one block, repeated N times · attention mixes positions, the MLP transforms each one">
      <text x={450} y={62} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        TRANSFORMER BLOCK
      </text>

      {BLOCKS.map((block, i) => {
        const y = Y0 + i * (BOX_H + GAP);
        const active = i === stage;
        const fill =
          block.kind === "io" ? C.cream : block.kind === "add" ? C.accentSoft : active ? C.accentSoft : C.paper;
        return (
          <g key={block.label + i}>
            <rect
              x={X}
              y={y}
              width={W}
              height={BOX_H}
              rx={block.kind === "io" ? 22 : 8}
              fill={fill}
              stroke={active ? C.accent : block.kind === "add" ? C.accent : C.line}
              strokeWidth={active ? 2 : 1.2}
              strokeDasharray={block.kind === "add" ? "5 4" : undefined}
            />
            <text
              x={X + W / 2}
              y={y + 27}
              textAnchor="middle"
              fontSize={12}
              fontFamily={block.kind === "io" ? FONT.mono : FONT.sans}
              fill={active ? C.accent : C.ink}
            >
              {block.label}
            </text>
            {i < BLOCKS.length - 1 ? (
              <path d={`M${X + W / 2} ${y + BOX_H} V${y + BOX_H + GAP - 2}`} stroke={C.muted} strokeWidth={1.2} />
            ) : null}
          </g>
        );
      })}

      <path
        d={`M${X} ${Y0 + BOX_H / 2} H${X - 46} V${Y0 + 3 * (BOX_H + GAP) + BOX_H / 2 - 10} H${X}`}
        fill="none"
        stroke={C.amber}
        strokeWidth={2}
        strokeDasharray="6 5"
      />
      <text
        x={X - 56}
        y={Y0 + 2 * (BOX_H + GAP)}
        textAnchor="middle"
        fontSize={9.5}
        fontFamily={FONT.mono}
        fill={C.amber}
        transform={`rotate(-90 ${X - 56} ${Y0 + 2 * (BOX_H + GAP)})`}
      >
        residual
      </text>

      <path
        d={`M${X} ${Y0 + 5 * (BOX_H + GAP) + BOX_H / 2} H${X - 46} V${Y0 + 6 * (BOX_H + GAP) + BOX_H / 2 + 10} H${X}`}
        fill="none"
        stroke={C.amber}
        strokeWidth={2}
        strokeDasharray="6 5"
      />

      <g>
        <rect x={640} y={130} width={210} height={120} rx={10} fill={C.paper} stroke={C.line} />
        <text x={658} y={158} fontSize={10} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.08em">
          SHAPES
        </text>
        <text x={658} y={184} fontSize={11} fontFamily={FONT.mono} fill={C.ink}>
          x: seq × d_model
        </text>
        <text x={658} y={206} fontSize={11} fontFamily={FONT.mono} fill={C.ink}>
          attn: seq × seq
        </text>
        <text x={658} y={228} fontSize={11} fontFamily={FONT.mono} fill={C.ink}>
          mlp: seq × 4·d_model
        </text>
      </g>

      <g>
        <rect x={640} y={282} width={210} height={96} rx={10} fill={C.accentSoft} opacity={0.6} />
        <text x={658} y={308} fontSize={10} fontFamily={FONT.mono} fill={C.accent}>
          PRE-NORM
        </text>
        <text x={658} y={330} fontSize={10.5} fontFamily={FONT.sans} fill={C.muted}>
          norm before each sublayer
        </text>
        <text x={658} y={350} fontSize={10.5} fontFamily={FONT.sans} fill={C.muted}>
          keeps the residual path clean
        </text>
        <text x={658} y={368} fontSize={10.5} fontFamily={FONT.sans} fill={C.muted}>
          and depth trainable
        </text>
      </g>
    </Canvas>
  );
}
