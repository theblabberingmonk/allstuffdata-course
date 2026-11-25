"use client";

import { C, Canvas, FONT } from "./Canvas";

const X0 = 210;
const X1 = 700;
const CY = 292;
const R = 10;

function positions(layers: number[]) {
  const gap = layers.length > 1 ? (X1 - X0) / (layers.length - 1) : 0;
  return layers.map((count, li) => {
    const x = X0 + li * gap;
    const spread = Math.min(300, count * 52);
    const step = count > 1 ? spread / (count - 1) : 0;
    const startY = CY - (count > 1 ? spread / 2 : 0);
    return Array.from({ length: count }, (_, ni) => ({ x, y: startY + ni * step, li, ni }));
  });
}

export function NetworkGraph({ p }: { p: Record<string, unknown> }) {
  const layers = (Array.isArray(p.layers) ? p.layers : [3, 5, 5, 2]).map(Number);
  const highlight = Number(p.highlightLayer ?? 0);
  const backward = Boolean(p.backward);

  const nodes = positions(layers);

  return (
    <Canvas caption={backward ? "backward: blame flows right to left" : `${layers.join(" → ")} · ${layers.reduce((a, b) => a + b, 0)} units`}>
      {nodes.slice(0, -1).map((layer, li) =>
        layer.map((a) =>
          nodes[li + 1].map((b) => {
            const into = b.li === highlight || a.li === highlight;
            const isBackwardEdge = backward && a.li >= highlight;
            return (
              <path
                key={`${a.li}-${a.ni}-${b.li}-${b.ni}`}
                d={`M${a.x} ${a.y} L${b.x} ${b.y}`}
                stroke={into ? (backward ? C.amber : C.accent) : C.line}
                strokeWidth={into ? 1.4 : 0.8}
                opacity={into ? 0.55 : 0.45}
              />
            );
          })
        )
      )}

      {nodes.map((layer) =>
        layer.map((n) => {
          const active = n.li === highlight;
          return (
            <g key={`n-${n.li}-${n.ni}`}>
              <circle
                cx={n.x}
                cy={n.y}
                r={active ? R + 2 : R}
                fill={active ? (backward ? C.amber : C.accent) : C.paper}
                stroke={active ? (backward ? C.amber : C.accent) : C.muted}
                strokeWidth={2}
              />
              {active ? <circle cx={n.x} cy={n.y} r={R + 9} fill={backward ? C.amber : C.accent} opacity={0.12} /> : null}
            </g>
          );
        })
      )}

      {nodes.map((layer, li) => {
        const label =
          li === 0 ? "input" : li === nodes.length - 1 ? "output" : `hidden ${li}`;
        return (
          <text
            key={`l-${li}`}
            x={layer[0].x}
            y={CY + 196}
            textAnchor="middle"
            fontSize={11}
            fontFamily={FONT.mono}
            fill={li === highlight ? C.accent : C.muted}
            letterSpacing="0.06em"
          >
            {label.toUpperCase()}
          </text>
        );
      })}

      <text x={450} y={92} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.1em">
        {backward ? "GRADIENTS" : "ACTIVATIONS"}
      </text>

      {backward ? (
        <g stroke={C.amber} strokeWidth={1.8} fill="none">
          <path d={`M${X1 + 20} ${CY + 168} H${X0 + 40}`} strokeDasharray="6 6" />
          <path d={`M${X0 + 48} ${CY + 162} l-8 6 l8 6`} />
        </g>
      ) : null}
    </Canvas>
  );
}
