"use client";

import { C, Canvas, FONT } from "./Canvas";

const CX = 450;
const CY = 296;
const KX = 72;
const KY = 50;

const px = (x: number) => CX + x * KX;
const py = (y: number) => CY - y * KY;

type Vec = [number, number];

export function VectorSpace({ p }: { p: Record<string, unknown> }) {
  const a = (Array.isArray(p.a) ? p.a : [3, 2]).map(Number) as Vec;
  const b = (Array.isArray(p.b) ? p.b : [1, 3]).map(Number) as Vec;
  const showDot = Boolean(p.showDot);
  const showAngle = Boolean(p.showAngle);
  const showSum = Boolean(p.showSum);

  const dot = a[0] * b[0] + a[1] * b[1];
  const la = Math.hypot(a[0], a[1]);
  const lb = Math.hypot(b[0], b[1]);
  const cos = dot / (la * lb || 1);
  const degrees = (Math.acos(Math.max(-1, Math.min(1, cos))) * 180) / Math.PI;

  const thetaA = Math.atan2(a[1], a[0]);
  let delta = Math.atan2(b[1], b[0]) - thetaA;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  const thetaB = thetaA + delta;
  const r = 64;

  const arc = `M${CX + r * Math.cos(thetaA)} ${CY - r * Math.sin(thetaA)} A${r} ${r} 0 0 ${
    delta > 0 ? 0 : 1
  } ${CX + r * Math.cos(thetaB)} ${CY - r * Math.sin(thetaB)}`;

  const sum: Vec = [a[0] + b[0], a[1] + b[1]];

  return (
    <Canvas
      caption={
        showDot
          ? `a·b = ${dot.toFixed(1)} · |a| = ${la.toFixed(2)} · |b| = ${lb.toFixed(2)}`
          : "a vector is a point, an arrow, and a direction"
      }
    >
      <defs>
        <marker id="vs-a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.accent} />
        </marker>
        <marker id="vs-b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.amber} />
        </marker>
        <marker id="vs-s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.good} />
        </marker>
      </defs>

      {[-4, -3, -2, -1, 1, 2, 3, 4].map((tick) => (
        <g key={`g${tick}`} stroke={C.line} opacity={0.5}>
          <path d={`M${px(tick)} ${py(-4.4)} V${py(4.4)}`} />
          <path d={`M${px(-4.4)} ${py(tick)} H${px(4.4)}`} />
        </g>
      ))}

      <path d={`M${px(-4.4)} ${CY} H${px(4.4)}`} stroke={C.muted} strokeWidth={1.4} />
      <path d={`M${CX} ${py(-4.4)} V${py(4.4)}`} stroke={C.muted} strokeWidth={1.4} />
      {[-4, -2, 2, 4].map((tick) => (
        <g key={`t${tick}`}>
          <text x={px(tick)} y={CY + 20} textAnchor="middle" fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
            {tick}
          </text>
          <text x={CX - 10} y={py(tick) + 4} textAnchor="end" fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
            {tick}
          </text>
        </g>
      ))}

      {showAngle ? (
        <g>
          <path d={arc} fill="none" stroke={C.muted} strokeWidth={1.4} strokeDasharray="4 4" />
          <text
            x={CX + (r + 20) * Math.cos(thetaA + delta / 2)}
            y={CY - (r + 20) * Math.sin(thetaA + delta / 2) + 4}
            textAnchor="middle"
            fontSize={11}
            fontFamily={FONT.mono}
            fill={C.muted}
          >
            {degrees.toFixed(0)}°
          </text>
        </g>
      ) : null}

      <path d={`M${CX} ${CY} L${px(a[0])} ${py(a[1])}`} stroke={C.accent} strokeWidth={3} markerEnd="url(#vs-a)" />
      <text x={px(a[0]) + 14} y={py(a[1]) - 10} fontSize={13} fontFamily={FONT.mono} fill={C.accent}>
        a
      </text>

      <path d={`M${CX} ${CY} L${px(b[0])} ${py(b[1])}`} stroke={C.amber} strokeWidth={3} markerEnd="url(#vs-b)" />
      <text x={px(b[0]) + 14} y={py(b[1]) - 10} fontSize={13} fontFamily={FONT.mono} fill={C.amber}>
        b
      </text>

      {showSum ? (
        <g>
          <path
            d={`M${CX} ${CY} L${px(sum[0])} ${py(sum[1])}`}
            stroke={C.good}
            strokeWidth={2}
            strokeDasharray="6 5"
            markerEnd="url(#vs-s)"
          />
          <text x={px(sum[0]) + 12} y={py(sum[1]) + 4} fontSize={12} fontFamily={FONT.mono} fill={C.good}>
            a+b
          </text>
        </g>
      ) : null}

      {showDot ? (
        <g>
          <rect x={104} y={84} width={214} height={66} rx={10} fill={C.paper} stroke={C.line} />
          <text x={118} y={110} fontSize={11.5} fontFamily={FONT.mono} fill={C.muted}>
            a·b = {dot.toFixed(2)}
          </text>
          <text x={118} y={130} fontSize={11.5} fontFamily={FONT.mono} fill={C.ink}>
            cos θ = {cos.toFixed(3)}
          </text>
        </g>
      ) : null}
    </Canvas>
  );
}
