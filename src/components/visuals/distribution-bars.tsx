"use client";

import { C, Canvas, FONT } from "./Canvas";

const TOKENS = ["the", "cat", "sat", "on", "mat", "."];
const P = [0.04, 0.52, 0.18, 0.06, 0.12, 0.08];
const Q = [0.08, 0.18, 0.24, 0.12, 0.26, 0.12];

const BASE = 430;
const MAX_BAR = 292;
const STEP = 120;
const X0 = 150;

const surprise = (p: number) => -Math.log2(Math.max(p, 1e-9));

const KL = P.reduce((sum, pv, i) => sum + pv * Math.log2(pv / Q[i]), 0);

export function DistributionBars({ p }: { p: Record<string, unknown> }) {
  const mode = p.mode === "two" ? "two" : p.mode === "entropy" ? "entropy" : "one";
  const highlight = Number(p.highlight ?? -1);
  const showValues = Boolean(p.showValues);

  const barH = (value: number) => (value / (mode === "entropy" ? 5 : 1)) * MAX_BAR;

  const caption =
    mode === "two"
      ? `KL(p‖q) = ${KL.toFixed(2)} bits · distributions disagree most on “on” and “the”`
      : mode === "entropy"
        ? "surprise = −log₂ p · rare outcomes carry more information"
        : "p(next token) — a distribution over the vocabulary";

  return (
    <Canvas caption={caption}>
      <text x={X0} y={84} fontSize={12} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.1em">
        NEXT-TOKEN DISTRIBUTION
      </text>

      {mode === "two" ? (
        <g>
          <circle cx={628} cy={78} r={5} fill={C.accent} />
          <text x={640} y={82} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
            truth p
          </text>
          <circle cx={712} cy={78} r={5} fill={C.amber} />
          <text x={724} y={82} fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
            model q
          </text>
        </g>
      ) : null}

      {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
        <g key={tick}>
          <path d={`M${X0 - 54} ${BASE - tick * MAX_BAR} H820`} stroke={C.line} opacity={0.45} />
          <text
            x={X0 - 64}
            y={BASE - tick * MAX_BAR + 4}
            textAnchor="end"
            fontSize={10.5}
            fontFamily={FONT.mono}
            fill={C.muted}
          >
            {mode === "entropy" ? (tick * 5).toFixed(1) : tick.toFixed(2)}
          </text>
        </g>
      ))}
      <path d={`M${X0 - 54} ${BASE} H820`} stroke={C.muted} strokeWidth={1.4} />

      {TOKENS.map((token, i) => {
        const cx = X0 + i * STEP;
        const hot = i === highlight;

        if (mode === "entropy") {
          const h = barH(surprise(P[i]));
          return (
            <g key={token}>
              {hot ? <rect x={cx - 44} y={BASE - h - 10} width={88} height={h + 10} rx={8} fill={C.amber} opacity={0.1} /> : null}
              <rect x={cx - 26} y={BASE - h} width={52} height={h} rx={5} fill={hot ? C.amber : C.accent} opacity={hot ? 1 : 0.75} />
              {showValues ? (
                <text x={cx} y={BASE - h - 12} textAnchor="middle" fontSize={11} fontFamily={FONT.mono} fill={hot ? C.amber : C.muted}>
                  {surprise(P[i]).toFixed(1)}
                </text>
              ) : null}
              <text x={cx} y={BASE + 24} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={hot ? C.ink : C.muted}>
                {token}
              </text>
              <text x={cx} y={BASE + 42} textAnchor="middle" fontSize={10} fontFamily={FONT.mono} fill={C.muted}>
                p {P[i].toFixed(2)}
              </text>
            </g>
          );
        }

        if (mode === "two") {
          const hp = barH(P[i]);
          const hq = barH(Q[i]);
          return (
            <g key={token}>
              {hot ? <rect x={cx - 46} y={BASE - Math.max(hp, hq) - 14} width={92} height={Math.max(hp, hq) + 14} rx={8} fill={C.accent} opacity={0.07} /> : null}
              <rect x={cx - 28} y={BASE - hp} width={26} height={hp} rx={4} fill={C.accent} />
              <rect x={cx + 2} y={BASE - hq} width={26} height={hq} rx={4} fill={C.amber} />
              <text x={cx} y={BASE + 24} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={hot ? C.ink : C.muted}>
                {token}
              </text>
            </g>
          );
        }

        const h = barH(P[i]);
        return (
          <g key={token}>
            {hot ? <rect x={cx - 40} y={BASE - h - 10} width={80} height={h + 10} rx={8} fill={C.accent} opacity={0.1} /> : null}
            <rect x={cx - 30} y={BASE - h} width={60} height={h} rx={5} fill={C.accent} opacity={hot ? 1 : 0.72} />
            {showValues ? (
              <text x={cx} y={BASE - h - 12} textAnchor="middle" fontSize={11} fontFamily={FONT.mono} fill={hot ? C.accent : C.muted}>
                {P[i].toFixed(2)}
              </text>
            ) : null}
            <text x={cx} y={BASE + 24} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={hot ? C.ink : C.muted}>
              {token}
            </text>
          </g>
        );
      })}
    </Canvas>
  );
}
