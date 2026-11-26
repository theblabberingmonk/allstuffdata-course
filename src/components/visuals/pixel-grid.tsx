"use client";

import { C, Canvas, FONT } from "./Canvas";

const N = 12;
const CELL = 26;
const X0 = 316;
const Y0 = 132;

function pixel(x: number, y: number) {
  const cx = x - (N - 1) / 2;
  const cy = y - (N - 1) / 2;
  const d = Math.hypot(cx, cy);
  let v = d < 4.2 ? 0.82 : d < 4.9 ? 0.5 : 0.22;
  v += 0.1 * Math.sin(x * 0.7) * Math.cos(y * 0.6);
  return Math.max(0, Math.min(1, v));
}

export function PixelGrid({ p }: { p: Record<string, unknown> }) {
  const channels = Number(p.channels ?? 1);

  return (
    <Canvas caption={channels === 3 ? "one 12×12 patch = 432 numbers" : "one 12×12 channel = 144 numbers"}>
      <text x={450} y={88} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        AN IMAGE IS A GRID OF NUMBERS
      </text>

      {Array.from({ length: N }, (_, y) =>
        Array.from({ length: N }, (_, x) => {
          const v = pixel(x, y);
          return (
            <rect
              key={`${x}-${y}`}
              x={X0 + x * CELL}
              y={Y0 + y * CELL}
              width={CELL - 1}
              height={CELL - 1}
              fill={C.ink}
              opacity={0.08 + v * 0.85}
            />
          );
        }),
      )}

      <rect x={X0} y={Y0} width={N * CELL} height={N * CELL} fill="none" stroke={C.line} />

      <g>
        <text x={X0 + N * CELL + 24} y={Y0 + 24} fontSize={10} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.08em">
          PATCH VALUES
        </text>
        {[
          [0, 0, 12],
          [3, 2, 64],
          [5, 5, 183],
          [8, 3, 91],
          [10, 9, 240],
        ].map(([x, y, v]) => (
          <text
            key={`${x}-${y}`}
            x={X0 + N * CELL + 24}
            y={Y0 + 52 + (y as number) * 18}
            fontSize={10.5}
            fontFamily={FONT.mono}
            fill={C.muted}
          >
            [{x}, {y}] = {v}
          </text>
        ))}
        <text x={X0 + N * CELL + 24} y={Y0 + 178} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
          {channels === 3 ? "3 channels (R, G, B)" : "one channel, 0–255"}
        </text>
      </g>

      <g>
        <rect x={150} y={476} width={600} height={42} rx={9} fill={C.accentSoft} />
        <text x={450} y={502} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.accent}>
          512 × 512 × 3 = 786,432 numbers per image
        </text>
      </g>
    </Canvas>
  );
}
