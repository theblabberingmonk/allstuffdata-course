"use client";

import { C, Canvas, FONT } from "./Canvas";

const M = [
  [1.7, 0.9],
  [0.3, 1.5],
];

const OX = 512;
const OY = 404;
const S = 86;

const mx = (x: number) => OX + x * S;
const my = (y: number) => OY - y * S;

const A = [
  [1, 2, 0],
  [0, 3, 1],
];
const B = [
  [2, 1],
  [0, 1],
  [4, 2],
];
const CELL = 44;

function Matrix({
  data,
  x,
  y,
  highlightRow,
  highlightCol,
  highlightCell,
}: {
  data: number[][];
  x: number;
  y: number;
  highlightRow?: number;
  highlightCol?: number;
  highlightCell?: [number, number];
}) {
  const rows = data.length;
  const cols = data[0].length;
  const w = cols * CELL;
  const h = rows * CELL;

  return (
    <g>
      <path d={`M${x - 10} ${y} v${h}`} stroke={C.muted} strokeWidth={2} />
      <path d={`M${x + w + 10} ${y} v${h}`} stroke={C.muted} strokeWidth={2} />

      {data.map((row, r) =>
        row.map((value, c) => {
          const hot =
            (highlightRow === r && highlightCol === undefined) ||
            (highlightCol === c && highlightRow === undefined) ||
            (highlightCell && highlightCell[0] === r && highlightCell[1] === c);
          return (
            <g key={`${r}-${c}`}>
              <rect
                x={x + c * CELL}
                y={y + r * CELL}
                width={CELL - 2}
                height={CELL - 2}
                rx={5}
                fill={hot ? C.accentSoft : C.paper}
                stroke={hot ? C.accent : C.line}
              />
              <text
                x={x + c * CELL + CELL / 2 - 1}
                y={y + r * CELL + CELL / 2 + 5}
                textAnchor="middle"
                fontSize={14}
                fontFamily={FONT.mono}
                fill={hot ? C.accent : C.ink}
              >
                {value}
              </text>
            </g>
          );
        }),
      )}
    </g>
  );
}

export function MatrixGrid({ p }: { p: Record<string, unknown> }) {
  const mode = p.mode === "multiply" ? "multiply" : "transform";
  const stage = Number(p.stage ?? 0);

  if (mode === "multiply") {
    return (
      <Canvas caption="(2×3) · (3×2) → (2×2) — inner dimensions must match">
        <text x={450} y={100} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
          MATRIX MULTIPLICATION
        </text>

        <text x={170} y={190} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted}>
          A · 2×3
        </text>
        <Matrix data={A} x={100} y={208} highlightRow={stage === 1 ? 0 : undefined} />

        <text x={392} y={300} textAnchor="middle" fontSize={22} fontFamily={FONT.mono} fill={C.muted}>
          ×
        </text>

        <text x={500} y={190} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted}>
          B · 3×2
        </text>
        <Matrix data={B} x={456} y={208} highlightCol={stage === 1 ? 1 : undefined} />

        <text x={660} y={300} textAnchor="middle" fontSize={22} fontFamily={FONT.mono} fill={C.muted}>
          =
        </text>

        <text x={760} y={190} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted}>
          C · 2×2
        </text>
        <Matrix data={[[2, 3], [4, 5]]} x={716} y={208} highlightCell={stage === 1 ? [0, 1] : undefined} />

        {stage === 1 ? (
          <g>
            <rect x={250} y={410} width={440} height={44} rx={10} fill={C.accentSoft} />
            <text x={470} y={438} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={C.accent}>
              row 0 · col 1 = 1·1 + 2·1 + 0·2 = 3
            </text>
          </g>
        ) : (
          <text x={450} y={440} textAnchor="middle" fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
            each output cell is one row dotted with one column
          </text>
        )}
      </Canvas>
    );
  }

  const e1 = [mx(1), my(0)] as const;
  const e2 = [mx(0), my(1)] as const;
  const t1 = [mx(1.7), my(0.3)] as const;
  const t2 = [mx(0.9), my(1.5)] as const;
  const t12 = [mx(2.6), my(1.8)] as const;

  return (
    <Canvas caption="the columns of a matrix are where the basis vectors land">
      <defs>
        <marker id="mg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
        </marker>
        <marker id="mg-hot" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.accent} />
        </marker>
      </defs>

      <text x={150} y={150} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.1em">
        M
      </text>
      {M.map((row, r) =>
        row.map((v, c) => (
          <g key={`${r}-${c}`}>
            <rect x={96 + c * 54} y={170 + r * 54} width={52} height={52} rx={6} fill={C.paper} stroke={C.line} />
            <text
              x={122 + c * 54}
              y={203 + r * 54}
              textAnchor="middle"
              fontSize={15}
              fontFamily={FONT.mono}
              fill={c === 0 ? C.accent : C.amber}
            >
              {v}
            </text>
          </g>
        )),
      )}
      <text x={150} y={300} textAnchor="middle" fontSize={10.5} fontFamily={FONT.mono} fill={C.accent}>
        col 1
      </text>
      <text x={204} y={300} textAnchor="middle" fontSize={10.5} fontFamily={FONT.mono} fill={C.amber}>
        col 2
      </text>

      {[0, 1, 2, 3].map((i) => (
        <g key={`grid${i}`} stroke={C.line} opacity={0.55}>
          <path d={`M${mx(i)} ${my(3.2)} V${my(0)}`} />
          <path d={`M${mx(0)} ${my(i)} H${mx(3.2)}`} />
        </g>
      ))}
      <path d={`M${mx(0)} ${my(3.2)} V${my(-0.3)}`} stroke={C.muted} strokeWidth={1.4} />
      <path d={`M${mx(-0.2)} ${my(0)} H${mx(3.2)}`} stroke={C.muted} strokeWidth={1.4} />

      <polygon
        points={`${mx(0)},${my(0)} ${mx(1)},${my(0)} ${mx(1)},${my(1)} ${mx(0)},${my(1)}`}
        fill="none"
        stroke={C.muted}
        strokeWidth={1.5}
        strokeDasharray="5 5"
      />

      {stage > 0 ? (
        <g>
          <polygon
            points={`${mx(0)},${my(0)} ${t1[0]},${t1[1]} ${t12[0]},${t12[1]} ${t2[0]},${t2[1]}`}
            fill={C.accent}
            opacity={0.12}
            stroke={C.accent}
            strokeWidth={2}
          />
          <path d={`M${mx(0)} ${my(0)} L${t1[0]} ${t1[1]}`} stroke={C.accent} strokeWidth={2.5} markerEnd="url(#mg-hot)" />
          <path d={`M${mx(0)} ${my(0)} L${t2[0]} ${t2[1]}`} stroke={C.accent} strokeWidth={2.5} markerEnd="url(#mg-hot)" />
          <text x={t1[0] + 10} y={t1[1] + 18} fontSize={11} fontFamily={FONT.mono} fill={C.accent}>
            M·e₁
          </text>
          <text x={t2[0] + 10} y={t2[1] - 8} fontSize={11} fontFamily={FONT.mono} fill={C.accent}>
            M·e₂
          </text>
        </g>
      ) : null}

      <path d={`M${mx(0)} ${my(0)} L${e1[0]} ${e1[1]}`} stroke={C.muted} strokeWidth={1.6} markerEnd="url(#mg-arrow)" />
      <path d={`M${mx(0)} ${my(0)} L${e2[0]} ${e2[1]}`} stroke={C.muted} strokeWidth={1.6} markerEnd="url(#mg-arrow)" />
      <text x={e1[0] + 8} y={e1[1] + 20} fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
        e₁
      </text>
      <text x={e2[0] - 26} y={e2[1] - 4} fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
        e₂
      </text>

      {stage === 2 ? (
        <text x={450} y={508} textAnchor="middle" fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
          stack M₂ · M₁ → still one linear map, until a nonlinearity breaks it
        </text>
      ) : null}
    </Canvas>
  );
}
