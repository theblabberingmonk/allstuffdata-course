"use client";

import { useState } from "react";
import { C, Canvas, FONT } from "./Canvas";

const DEFAULT_TOKENS = ["All", "Stuff", "Data", "teaches", "AI", "for", "free"];
const DEFAULT_IDS = [4783, 9120, 4421, 12873, 9552, 527, 3411];

const EMBED = [0.21, -1.4, 0.88, 0.03, 1.12, -0.47, 0.65, -0.9];

export function TokenGrid({ p }: { p: Record<string, unknown> }) {
  const tokens = Array.isArray(p.tokens) ? (p.tokens as string[]) : DEFAULT_TOKENS;
  const ids = Array.isArray(p.ids) ? (p.ids as number[]) : DEFAULT_IDS;
  const initial = Number(p.highlight ?? 2);
  const [selected, setSelected] = useState(initial);
  const sel = Math.max(0, Math.min(tokens.length - 1, selected));

  const widths = tokens.map((t) => Math.max(44, t.length * 9 + 22));
  const gap = 8;
  const total = widths.reduce((a, b) => a + b, 0) + gap * (tokens.length - 1);
  let cursor = 450 - total / 2;

  const vector = EMBED.map((v, i) => Number((v + (sel - 2) * 0.07 * (i + 1)).toFixed(2)));

  return (
    <Canvas caption="text → tokens → ids → vectors">
      <text x={450} y={84} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        TOKENIZER
      </text>

      {tokens.map((token, i) => {
        const x = cursor;
        const w = widths[i];
        cursor += w + gap;
        const active = i === sel;
        return (
          <g key={`${token}-${i}`} onClick={() => setSelected(i)} style={{ cursor: "pointer" }}>
            <rect
              x={x}
              y={132}
              width={w}
              height={44}
              rx={8}
              fill={active ? C.accentSoft : C.paper}
              stroke={active ? C.accent : C.line}
              strokeWidth={active ? 2 : 1.3}
            />
            <text
              x={x + w / 2}
              y={160}
              textAnchor="middle"
              fontSize={13}
              fontFamily={FONT.mono}
              fill={active ? C.accent : C.ink}
            >
              {token}
            </text>
            <text x={x + w / 2} y={196} textAnchor="middle" fontSize={9.5} fontFamily={FONT.mono} fill={C.muted}>
              {ids[i] ?? 0}
            </text>
            {i < tokens.length - 1 ? (
              <text x={x + w + gap / 2} y={160} textAnchor="middle" fontSize={9} fill={C.line}>
                |
              </text>
            ) : null}
          </g>
        );
      })}

      <path d={`M${450} 212 V252`} stroke={C.muted} strokeWidth={1.4} strokeDasharray="4 4" />
      <path d={`M444 246 l6 7 l6 -7`} fill="none" stroke={C.muted} strokeWidth={1.4} />

      <text x={450} y={292} textAnchor="middle" fontSize={11} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.1em">
        EMBEDDING · 8 OF 4096 DIMENSIONS
      </text>

      {vector.map((v, i) => {
        const x = 450 - (vector.length * 52) / 2 + i * 52;
        const intensity = Math.min(1, Math.abs(v) / 1.6);
        return (
          <g key={i}>
            <rect
              x={x}
              y={318}
              width={46}
              height={46}
              rx={7}
              fill={v >= 0 ? C.accent : C.amber}
              opacity={0.1 + intensity * 0.35}
              stroke={C.line}
            />
            <text x={x + 23} y={347} textAnchor="middle" fontSize={10.5} fontFamily={FONT.mono} fill={C.ink}>
              {v}
            </text>
          </g>
        );
      })}

      <text x={450} y={410} textAnchor="middle" fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
        click a token to see it become numbers
      </text>

      <g>
        <rect x={310} y={442} width={280} height={40} rx={9} fill={C.accentSoft} />
        <text x={450} y={467} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.accent}>
          “{tokens[sel]}” → {ids[sel] ?? 0} → {vector.slice(0, 3).join(", ")}, …
        </text>
      </g>
    </Canvas>
  );
}
