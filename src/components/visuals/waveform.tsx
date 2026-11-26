"use client";

import { C, Canvas, FONT } from "./Canvas";

function amp(x: number) {
  return Math.sin(x * 0.9) * 0.55 + Math.sin(x * 2.3) * 0.2;
}

function specValue(t: number, f: number) {
  const v = Math.sin(t * 1.7 + f * 0.9) * Math.cos(t * 0.6 - f * 1.3);
  const band = Math.exp(-((f - 4 - 3 * Math.sin(t * 0.4)) ** 2) / 8);
  return Math.max(0, Math.min(1, 0.25 + 0.45 * v + 0.5 * band));
}

export function Waveform({ p }: { p: Record<string, unknown> }) {
  const mode = p.mode === "spectrogram" ? "spectrogram" : p.mode === "tokens" ? "tokens" : "wave";
  const highlight = Number(p.highlight ?? -1);

  if (mode === "wave") {
    const points = Array.from({ length: 220 }, (_, i) => {
      const x = i / 219;
      const y = amp(x * 12) * Math.sin(x * 60);
      return `${i === 0 ? "M" : "L"}${(110 + x * 680).toFixed(1)} ${(300 - y * 150).toFixed(1)}`;
    }).join(" ");

    return (
      <Canvas caption="one second of speech ≈ 16,000 amplitude values">
        <text x={450} y={96} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
          WAVEFORM
        </text>
        <path d={`M110 300 H790`} stroke={C.line} strokeWidth={1.4} />
        <path d={points} fill="none" stroke={C.accent} strokeWidth={1.8} />
        <path
          d={`M110 190 C 260 140, 380 250, 500 200 S 700 120, 790 180`}
          fill="none"
          stroke={C.amber}
          strokeWidth={1.5}
          strokeDasharray="5 6"
        />
        <text x={110} y={360} fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
          0s
        </text>
        <text x={790} y={360} textAnchor="end" fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
          1s
        </text>
        <text x={450} y={430} textAnchor="middle" fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
          amplitude over time — a model cannot eat this directly
        </text>
      </Canvas>
    );
  }

  if (mode === "spectrogram") {
    const cols = 40;
    const rows = 16;
    const cw = 660 / cols;
    const ch = 240 / rows;
    return (
      <Canvas caption="time → and frequency ↑ · a picture of sound">
        <text x={450} y={86} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
          SPECTROGRAM
        </text>
        {Array.from({ length: cols }, (_, t) =>
          Array.from({ length: rows }, (_, f) => {
            const v = specValue(t / 4, f / 2);
            return (
              <rect
                key={`${t}-${f}`}
                x={110 + t * cw}
                y={140 + (rows - 1 - f) * ch}
                width={cw + 0.4}
                height={ch + 0.4}
                fill={C.accent}
                opacity={0.06 + v * 0.8}
              />
            );
          }),
        )}
        <rect x={110} y={140} width={660} height={240} fill="none" stroke={C.line} />
        <text x={110} y={404} fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
          time
        </text>
        <text x={100} y={146} textAnchor="end" fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
          high
        </text>
        <text x={100} y={380} textAnchor="end" fontSize={10.5} fontFamily={FONT.mono} fill={C.muted}>
          low
        </text>
        <text x={450} y={444} textAnchor="middle" fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
          spectral features are what speech models actually learn
        </text>
      </Canvas>
    );
  }

  return (
    <Canvas caption="frames → tokens → a language model can read audio">
      <text x={450} y={86} textAnchor="middle" fontSize={11.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.12em">
        AUDIO TOKENS
      </text>
      {Array.from({ length: 8 }, (_, i) => {
        const x = 84 + i * 94;
        const active = i === highlight;
        return (
          <g key={i}>
            <rect
              x={x}
              y={150}
              width={78}
              height={108}
              rx={6}
              fill={active ? C.accentSoft : C.paper}
              stroke={active ? C.accent : C.line}
            />
            {Array.from({ length: 12 }, (_, f) => (
              <rect
                key={f}
                x={x + 6 + (f % 4) * 17}
                y={158 + Math.floor(f / 4) * 32}
                width={13}
                height={26}
                rx={2}
                fill={C.accent}
                opacity={0.15 + (0.7 * ((i * 3 + f * 5) % 9)) / 9}
              />
            ))}
            <text x={x + 39} y={282} textAnchor="middle" fontSize={10} fontFamily={FONT.mono} fill={C.muted}>
              {i * 20}ms
            </text>
          </g>
        );
      })}

      <path d={`M450 310 V344`} stroke={C.muted} strokeWidth={1.4} strokeDasharray="4 4" />
      <path d={`M444 338 l6 7 l6 -7`} fill="none" stroke={C.muted} strokeWidth={1.4} />

      <text x={450} y={382} textAnchor="middle" fontSize={11} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.1em">
        TOKEN IDS
      </text>
      {[4291, 178, 9004, 552, 2210].map((id, i) => (
        <g key={id}>
          <rect x={210 + i * 96} y={402} width={84} height={38} rx={7} fill={C.paper} stroke={C.line} />
          <text x={252 + i * 96} y={426} textAnchor="middle" fontSize={12} fontFamily={FONT.mono} fill={C.ink}>
            {id}
          </text>
        </g>
      ))}
      <text x={450} y={482} textAnchor="middle" fontSize={12} fontFamily={FONT.sans} fill={C.muted}>
        now it is a sequence problem, and transformers are good at those
      </text>
    </Canvas>
  );
}
