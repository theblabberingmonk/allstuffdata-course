"use client";

import { C, Canvas, FONT } from "./Canvas";

export function RagFlow({ p }: { p: Record<string, unknown> }) {
  const stage = Number(p.stage ?? p.highlight ?? 1);

  const offline = ["Documents", "Chunks", "Vectors"];
  const online = ["Question", "Retrieve", "Answer"];

  return (
    <Canvas caption="offline: build the index · online: retrieve, then answer with citations">
      <text x={110} y={70} fontSize={10} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        OFFLINE
      </text>
      <text x={742} y={70} fontSize={10} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        ONLINE
      </text>

      {offline.map((label, i) => {
        const active = stage === i;
        const y = 96 + i * 118;
        return (
          <g key={label}>
            <rect
              x={70}
              y={y}
              width={176}
              height={72}
              rx={12}
              fill={active ? C.accentSoft : C.paper}
              stroke={active ? C.accent : C.line}
              strokeWidth={active ? 2 : 1.3}
            />
            <text x={90} y={y + 30} fontSize={9.5} fontFamily={FONT.mono} fill={active ? C.accent : C.muted}>
              {`0${i + 1}`}
            </text>
            <text x={90} y={y + 54} fontSize={14} fontWeight={600} fontFamily={FONT.sans} fill={C.ink}>
              {label}
            </text>
            {i < 2 ? (
              <path
                d={`M158 ${y + 72} V${y + 110}`}
                stroke={C.muted}
                strokeWidth={1.4}
                markerEnd="url(#rag-arrow)"
              />
            ) : null}
          </g>
        );
      })}

      <g>
        <rect x={330} y={166} width={196} height={230} rx={14} fill={C.paper} stroke={C.line} strokeDasharray="7 6" />
        <text x={428} y={196} textAnchor="middle" fontSize={9.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.1em">
          VECTOR INDEX
        </text>
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2].map((col) => (
            <rect
              key={`${row}-${col}`}
              x={360 + col * 46}
              y={218 + row * 40}
              width={38}
              height={30}
              rx={4}
              fill={C.accent}
              opacity={0.12 + ((row + col) % 3) * 0.14}
            />
          )),
        )}
        <text x={428} y={382} textAnchor="middle" fontSize={10} fontFamily={FONT.sans} fill={C.muted}>
          nearest neighbours
        </text>
      </g>

      <path d="M246 350 H322" stroke={C.muted} strokeWidth={1.4} markerEnd="url(#rag-arrow)" />
      <path d="M526 280 H598" stroke={C.muted} strokeWidth={1.4} markerEnd="url(#rag-arrow)" />

      {online.map((label, i) => {
        const active = stage === i + 3;
        const y = 96 + i * 118;
        return (
          <g key={label}>
            <rect
              x={606}
              y={y}
              width={176}
              height={72}
              rx={12}
              fill={active ? C.accentSoft : C.paper}
              stroke={active ? C.accent : C.line}
              strokeWidth={active ? 2 : 1.3}
            />
            <text x={626} y={y + 30} fontSize={9.5} fontFamily={FONT.mono} fill={active ? C.accent : C.muted}>
              {`0${i + 1}`}
            </text>
            <text x={626} y={y + 54} fontSize={14} fontWeight={600} fontFamily={FONT.sans} fill={C.ink}>
              {label}
            </text>
            {i < 2 ? (
              <path d={`M694 ${y + 72} V${y + 110}`} stroke={C.muted} strokeWidth={1.4} markerEnd="url(#rag-arrow)" />
            ) : null}
          </g>
        );
      })}

      <text x={694} y={430} textAnchor="middle" fontSize={10.5} fontFamily={FONT.sans} fill={C.muted}>
        answer must cite a chunk
      </text>

      <defs>
        <marker id="rag-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
        </marker>
      </defs>
    </Canvas>
  );
}
