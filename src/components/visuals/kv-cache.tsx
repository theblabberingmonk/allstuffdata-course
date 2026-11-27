"use client";

import { C, Canvas, FONT } from "./Canvas";

const TOKENS = ["The", "cat", "sat", "on", "the", "mat", "and", "slept"];

export function KvCache({ p }: { p: Record<string, unknown> }) {
  const highlight = Number(p.highlight ?? 7);
  const layers = Number(p.layers ?? 32);
  const heads = Number(p.heads ?? 8);
  const dim = Number(p.dim ?? 128);
  const tokens = TOKENS.length;

  const gb = (2 * layers * heads * dim * tokens * 2) / 1e9;

  return (
    <Canvas caption={`KV cache for ${tokens} tokens ≈ ${gb.toFixed(3)} GB per sequence`}>
      <text x={450} y={78} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        CACHED KEYS AND VALUES
      </text>

      {TOKENS.map((token, i) => {
        const x = 112 + i * 86;
        const cached = i < highlight;
        const current = i === highlight;
        return (
          <g key={token + i}>
            <rect
              x={x}
              y={130}
              width={72}
              height={46}
              rx={7}
              fill={current ? C.accent : cached ? C.accentSoft : C.paper}
              stroke={current ? C.accent : C.line}
              strokeWidth={current ? 2 : 1.2}
            />
            <text
              x={x + 36}
              y={159}
              textAnchor="middle"
              fontSize={11}
              fontFamily={FONT.mono}
              fill={current ? C.paper : C.ink}
            >
              {token}
            </text>
            <text x={x + 36} y={196} textAnchor="middle" fontSize={8.5} fontFamily={FONT.mono} fill={C.muted}>
              t={i}
            </text>

            <rect x={x} y={214} width={34} height={26} rx={4} fill={cached || current ? C.accent : C.line} opacity={cached || current ? 0.35 : 0.4} />
            <rect x={x + 38} y={214} width={34} height={26} rx={4} fill={cached || current ? C.amber : C.line} opacity={cached || current ? 0.3 : 0.4} />
            <text x={x + 17} y={232} textAnchor="middle" fontSize={9} fontFamily={FONT.mono} fill={cached || current ? C.ink : C.muted}>
              K
            </text>
            <text x={x + 55} y={232} textAnchor="middle" fontSize={9} fontFamily={FONT.mono} fill={cached || current ? C.ink : C.muted}>
              V
            </text>
          </g>
        );
      })}

      <g>
        <text x={112} y={292} fontSize={10} fontFamily={FONT.mono} fill={C.muted}>
          cache size
        </text>
        <rect x={112} y={304} width={676} height={18} rx={9} fill={C.line} opacity={0.5} />
        <rect
          x={112}
          y={304}
          width={(676 * (highlight + 1)) / tokens}
          height={18}
          rx={9}
          fill={C.accent}
          opacity={0.65}
        />
        <text x={800} y={318} textAnchor="end" fontSize={10.5} fontFamily={FONT.mono} fill={C.ink}>
          {(2 * layers * heads * dim * (highlight + 1) * 2).toLocaleString()} bytes
        </text>
      </g>

      <g>
        <rect x={112} y={356} width={320} height={92} rx={10} fill={C.paper} stroke={C.line} />
        <text x={128} y={380} fontSize={10} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.08em">
          THE FORMULA
        </text>
        <text x={128} y={404} fontSize={10.5} fontFamily={FONT.mono} fill={C.ink}>
          2 · layers · kv_heads · dim · tokens · bytes
        </text>
        <text x={128} y={432} fontSize={10.5} fontFamily={FONT.mono} fill={C.accent}>
          2 · {layers} · {heads} · {dim} · {tokens} · 2
        </text>
      </g>

      <text x={462} y={382} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
        One new token appends one K/V pair.
      </text>
      <text x={462} y={404} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
        Everything before it is never recomputed.
      </text>
      <text x={462} y={432} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
        Context and concurrency grow this linearly.
      </text>
    </Canvas>
  );
}
