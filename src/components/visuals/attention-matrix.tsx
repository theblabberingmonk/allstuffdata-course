"use client";

import { useState } from "react";
import { C, Canvas, FONT } from "./Canvas";

const TOKENS = ["The", "cat", "sat", "on", "the", "mat"];
const CELL = 54;
const X0 = 286;
const Y0 = 152;

function weightsFor(i: number, mask: boolean) {
  const valid = TOKENS.map((_, j) => j).filter((j) => !mask || j <= i);
  const raw = valid.map((j) => {
    const near = 1 / (1 + Math.abs(i - j) * 0.85);
    const content = 0.45 * (((i * 3 + j * 5) % 7) / 7);
    return near + content + (i === j ? 0.25 : 0);
  });
  const total = raw.reduce((a, b) => a + b, 0);
  const out = new Array(TOKENS.length).fill(0);
  valid.forEach((j, k) => {
    out[j] = raw[k] / total;
  });
  return out;
}

export function AttentionMatrix({ p }: { p: Record<string, unknown> }) {
  const mask = Boolean(p.mask);
  const showValues = Boolean(p.showValues);
  const [selected, setSelected] = useState(Number(p.row ?? 2));
  const row = Math.max(0, Math.min(TOKENS.length - 1, selected));

  const rows = TOKENS.map((_, i) => weightsFor(i, mask));
  const weights = rows[row];

  const top = TOKENS.map((t, j) => ({ t, w: weights[j], j }))
    .filter((x) => x.w > 0)
    .sort((a, b) => b.w - a.w)
    .slice(0, 3);

  return (
    <Canvas
      caption={
        mask
          ? "causal mask: a token can only attend to itself and the past"
          : "each row is one query attending over every key"
      }
    >
      <text x={450} y={80} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        ATTENTION WEIGHTS
      </text>

      {TOKENS.map((token, j) => (
        <text
          key={`col-${j}`}
          x={X0 + j * CELL + CELL / 2}
          y={Y0 - 14}
          textAnchor="middle"
          fontSize={9.5}
          fontFamily={FONT.mono}
          fill={C.muted}
        >
          {token}
        </text>
      ))}

      {rows.map((rowWeights, i) =>
        rowWeights.map((w, j) => {
          const x = X0 + j * CELL;
          const y = Y0 + i * CELL;
          const masked = mask && j > i;
          const inRow = i === row;
          const intensity = 0.06 + w * 0.75;
          return (
            <g key={`${i}-${j}`} onClick={() => setSelected(i)} style={{ cursor: "pointer" }}>
              <rect
                x={x + 1}
                y={y + 1}
                width={CELL - 2}
                height={CELL - 2}
                rx={5}
                fill={masked ? C.line : C.accent}
                opacity={masked ? 0.35 : intensity}
                stroke={inRow && !masked ? C.accent : "transparent"}
                strokeWidth={1.5}
              />
              {masked ? (
                <path d={`M${x + 8} ${y + CELL - 8} L${x + CELL - 8} ${y + 8}`} stroke={C.muted} strokeWidth={1} opacity={0.5} />
              ) : null}
              {!masked && (showValues || inRow) ? (
                <text
                  x={x + CELL / 2}
                  y={y + CELL / 2 + 4}
                  textAnchor="middle"
                  fontSize={9.5}
                  fontFamily={FONT.mono}
                  fill={intensity > 0.4 ? C.paper : C.ink}
                >
                  {w.toFixed(2)}
                </text>
              ) : null}
            </g>
          );
        }),
      )}

      {TOKENS.map((token, i) => (
        <text
          key={`row-${i}`}
          x={X0 - 12}
          y={Y0 + i * CELL + CELL / 2 + 4}
          textAnchor="end"
          fontSize={10.5}
          fontFamily={FONT.mono}
          fill={i === row ? C.accent : C.muted}
          onClick={() => setSelected(i)}
          style={{ cursor: "pointer" }}
        >
          {token}
        </text>
      ))}

      <g>
        <rect x={646} y={Y0} width={214} height={196} rx={12} fill={C.paper} stroke={C.line} />
        <text x={664} y={Y0 + 26} fontSize={10} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.08em">
          QUERY
        </text>
        <text x={664} y={Y0 + 48} fontSize={15} fontFamily={FONT.mono} fill={C.ink}>
          “{TOKENS[row]}”
        </text>
        {top.map((item, i) => (
          <g key={item.t}>
            <text x={664} y={Y0 + 82 + i * 34} fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
              {item.t}
            </text>
            <rect x={706} y={Y0 + 72 + i * 34} width={Math.max(4, item.w * 120)} height={12} rx={3} fill={C.accent} opacity={0.75} />
            <text x={836} y={Y0 + 82 + i * 34} textAnchor="end" fontSize={9.5} fontFamily={FONT.mono} fill={C.ink}>
              {item.w.toFixed(2)}
            </text>
          </g>
        ))}
        <text x={664} y={Y0 + 178} fontSize={9.5} fontFamily={FONT.sans} fill={C.muted}>
          click any row to change the query
        </text>
      </g>

      <g>
        <rect x={X0} y={Y0 + CELL * TOKENS.length + 22} width={12} height={12} rx={3} fill={C.accent} opacity={0.55} />
        <text x={X0 + 20} y={Y0 + CELL * TOKENS.length + 32} fontSize={10} fontFamily={FONT.sans} fill={C.muted}>
          attended
        </text>
        {mask ? (
          <>
            <rect x={X0 + 96} y={Y0 + CELL * TOKENS.length + 22} width={12} height={12} rx={3} fill={C.line} />
            <text x={X0 + 116} y={Y0 + CELL * TOKENS.length + 32} fontSize={10} fontFamily={FONT.sans} fill={C.muted}>
              masked
            </text>
          </>
        ) : null}
      </g>
    </Canvas>
  );
}
