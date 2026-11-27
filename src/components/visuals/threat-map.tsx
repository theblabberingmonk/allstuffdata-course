"use client";

import { C, Canvas, FONT } from "./Canvas";

const SURFACES = ["user input", "retrieved docs", "tool output"];

export function ThreatMap({ p }: { p: Record<string, unknown> }) {
  const stage = Number(p.stage ?? p.highlight ?? 1);

  return (
    <Canvas caption="data becomes instructions at every surface · the model cannot tell them apart">
      <defs>
        <marker id="tm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={C.muted} />
        </marker>
      </defs>

      <text x={450} y={74} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        INJECTION PATH
      </text>

      <g>
        <rect x={40} y={226} width={150} height={100} rx={12} fill={C.paper} stroke={C.line} />
        <text x={115} y={258} textAnchor="middle" fontSize={9.5} fontFamily={FONT.mono} fill={C.bad}>
          ATTACKER
        </text>
        <text x={115} y={282} textAnchor="middle" fontSize={11} fontFamily={FONT.sans} fill={C.ink}>
          plants text
        </text>
        <text x={115} y={302} textAnchor="middle" fontSize={10} fontFamily={FONT.sans} fill={C.muted}>
          never signs in
        </text>
      </g>

      <path d="M190 276 H236" stroke={C.muted} strokeWidth={1.5} markerEnd="url(#tm-arrow)" />

      {SURFACES.map((surface, i) => {
        const y = 120 + i * 96;
        const active = i === stage - 1;
        return (
          <g key={surface}>
            <rect
              x={248}
              y={y}
              width={196}
              height={72}
              rx={10}
              fill={active ? C.amber : C.paper}
              opacity={active ? 0.18 : 1}
              stroke={active ? C.amber : C.line}
              strokeWidth={active ? 1.8 : 1.2}
            />
            <text x={268} y={y + 28} fontSize={9} fontFamily={FONT.mono} fill={C.muted}>
              {`0${i + 1}`}
            </text>
            <text x={268} y={y + 52} fontSize={12.5} fontFamily={FONT.sans} fill={C.ink}>
              {surface}
            </text>
          </g>
        );
      })}

      <path d="M444 276 H500" stroke={C.muted} strokeWidth={1.5} markerEnd="url(#tm-arrow)" />
      <text x={472} y={264} textAnchor="middle" fontSize={9} fontFamily={FONT.mono} fill={C.muted}>
        text
      </text>

      <g>
        <rect x={510} y={216} width={150} height={120} rx={12} fill={C.accentSoft} stroke={C.accent} strokeWidth={1.4} />
        <text x={585} y={248} textAnchor="middle" fontSize={9.5} fontFamily={FONT.mono} fill={C.accent}>
          THE MODEL
        </text>
        <text x={585} y={274} textAnchor="middle" fontSize={11} fontFamily={FONT.sans} fill={C.ink}>
          one channel
        </text>
        <text x={585} y={294} textAnchor="middle" fontSize={10} fontFamily={FONT.sans} fill={C.muted}>
          instructions
        </text>
        <text x={585} y={312} textAnchor="middle" fontSize={10} fontFamily={FONT.sans} fill={C.muted}>
          and data
        </text>
      </g>

      <path d="M660 276 H706" stroke={C.muted} strokeWidth={1.5} markerEnd="url(#tm-arrow)" />

      <g>
        <rect x={716} y={206} width={150} height={140} rx={12} fill={C.paper} stroke={C.bad} strokeWidth={1.4} />
        <text x={791} y={238} textAnchor="middle" fontSize={9.5} fontFamily={FONT.mono} fill={C.bad}>
          WHAT IT CAN REACH
        </text>
        <text x={791} y={264} textAnchor="middle" fontSize={11} fontFamily={FONT.sans} fill={C.ink}>
          secrets · email
        </text>
        <text x={791} y={286} textAnchor="middle" fontSize={11} fontFamily={FONT.sans} fill={C.ink}>
          files · payments
        </text>
        <text x={791} y={312} textAnchor="middle" fontSize={10} fontFamily={FONT.sans} fill={C.muted}>
          blast radius
        </text>
      </g>

      <text x={450} y={460} textAnchor="middle" fontSize={11} fontFamily={FONT.sans} fill={C.muted}>
        least privilege at the right edge is the defence that actually limits damage
      </text>
    </Canvas>
  );
}
