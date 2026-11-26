"use client";

import { C, Canvas, FONT } from "./Canvas";

const HOUSING_HEADERS = ["area", "rooms", "age", "price"];
const HOUSING_ROWS = [
  ["118", "3", "12", "412k"],
  ["74", "2", "31", "268k"],
  ["201", "5", "4", "655k"],
  ["92", "3", "18", "341k"],
  ["156", "4", "9", "498k"],
];

const GENERIC_HEADERS = ["name", "kind", "score", "label"];
const GENERIC_ROWS = [
  ["alpha", "metric", "0.82", "pass"],
  ["beta", "metric", "0.64", "pass"],
  ["gamma", "metric", "0.31", "fail"],
  ["delta", "metric", "0.77", "pass"],
  ["epsilon", "metric", "0.58", "pass"],
];

const VECTOR = [0.42, -0.17, 0.88, 0.05];

export function TableVector({ p }: { p: Record<string, unknown> }) {
  const highlight = Number(p.highlightRow ?? 0);
  const showVector = Boolean(p.showVector);
  const duplicate = Boolean(p.duplicate);
  const showMissing = Boolean(p.showMissing);
  const labelColumn = Number(p.labelColumn ?? 3);
  const housing = p.variant === "housing";

  const HEADERS = housing ? HOUSING_HEADERS : GENERIC_HEADERS;
  const ROWS = housing ? HOUSING_ROWS : GENERIC_ROWS;

  const tableX = 52;
  const tableY = 132;
  const rowH = 54;
  const COL_X = [96, 226, 316, 406];

  return (
    <Canvas caption={showVector ? "one row → one point in space" : "rows = examples, columns = measurements"}>
      <text x={tableX} y={98} fontSize={12} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        TRAINING TABLE
      </text>

      <rect
        x={tableX}
        y={tableY}
        width={470}
        height={44 + ROWS.length * rowH}
        rx={14}
        fill={C.paper}
        stroke={C.line}
      />

      {HEADERS.map((h, i) => (
        <text
          key={h}
          x={COL_X[i]}
          y={tableY + 28}
          fontSize={11.5}
          fontFamily={FONT.mono}
          fill={i === labelColumn ? C.accent : C.muted}
          letterSpacing="0.04em"
        >
          {h}
        </text>
      ))}
      <path d={`M${tableX + 12} ${tableY + 44} H${tableX + 458}`} stroke={C.line} />

      {ROWS.map((row, r) => {
        const y = tableY + 44 + r * rowH;
        const active = r === highlight;
        return (
          <g key={r}>
            {active ? (
              <rect
                x={tableX + 6}
                y={y + 2}
                width={458}
                height={rowH - 4}
                rx={8}
                fill={C.accentSoft}
                stroke={C.accent}
                strokeWidth={1.2}
                strokeDasharray={showMissing ? "5 4" : undefined}
              />
            ) : null}
            {active ? <path d={`M${tableX + 6} ${y + 10} v${rowH - 20}`} stroke={C.accent} strokeWidth={3} /> : null}
            {row.map((cell, c) => {
              const missing = showMissing && c < 3;
              return (
                <text
                  key={c}
                  x={COL_X[c]}
                  y={y + 33}
                  fontSize={14}
                  fontFamily={c === 3 ? FONT.mono : FONT.sans}
                  fill={missing ? C.bad : c === labelColumn ? C.ink : C.muted}
                  fontWeight={c === 3 ? 600 : 400}
                >
                  {missing ? "?" : cell}
                </text>
              );
            })}
            {active && duplicate ? (
              <text x={tableX + 320} y={y + 33} fontSize={10} fontFamily={FONT.mono} fill={C.bad}>
                dup
              </text>
            ) : null}
            {active && showMissing ? (
              <text x={tableX + 300} y={y + 33} fontSize={10} fontFamily={FONT.mono} fill={C.bad}>
                not collected
              </text>
            ) : null}
          </g>
        );
      })}

      <g stroke={C.line} strokeWidth={1.6} fill="none">
        <path d={`M${tableX + 490} 340 h34`} />
        <path d={`M${tableX + 518} 334 l8 6 l-8 6`} />
      </g>

      {showVector ? (
        <g>
          <text x={600} y={98} fontSize={12} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
            ROW AS A VECTOR
          </text>
          {VECTOR.map((v, i) => (
            <g key={i}>
              <rect x={600} y={132 + i * 62} width={236} height={48} rx={10} fill={C.paper} stroke={C.line} />
              <text x={616} y={162 + i * 62} fontSize={13} fontFamily={FONT.sans} fill={C.ink}>
                [{`${i}`}]
              </text>
              <text x={806} y={162 + i * 62} textAnchor="end" fontSize={14} fontFamily={FONT.mono} fill={C.accent}>
                {v > 0 ? " " : ""}
                {v.toFixed(2)}
              </text>
            </g>
          ))}
          <text x={600} y={132 + 4 * 62 + 24} fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
            the model only ever sees this
          </text>
        </g>
      ) : (
        <g>
          <text x={704} y={300} textAnchor="middle" fontSize={13} fontFamily={FONT.sans} fill={C.ink} fontWeight={600}>
            label
          </text>
          <text x={704} y={324} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={C.accent}>
            price
          </text>
          <text x={704} y={352} textAnchor="middle" fontSize={11.5} fontFamily={FONT.sans} fill={C.muted}>
            what we predict
          </text>
          <circle cx={704} cy={252} r={6} fill={C.accent} />
          <path d="M704 264 v10" stroke={C.accent} strokeWidth={1.5} />
        </g>
      )}
    </Canvas>
  );
}
