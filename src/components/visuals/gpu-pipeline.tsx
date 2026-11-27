"use client";

import { useEffect, useState } from "react";
import { C, Canvas, FONT } from "./Canvas";

/* ---------------------------------------------------------------------------
   A native, dependency-free GPU pipeline lab.
   Axonometric scene + cycle chart, driven by one clock angle, so stepping and
   scrubbing are exact. Styled with the same tokens as every other visual.
--------------------------------------------------------------------------- */

const OX = 58;
const OY = 235;
const DX = 0.45;
const DY = 0.34;

const P = (x: number, y: number, z: number): [number, number] => [OX + x + y * DX, OY + y * DY - z];

const STAGE_X = [70, 250, 430, 610];
const W = 130;
const D = 100;
const H = 64;
const SY = 95;

const TOP_FACE = "color-mix(in srgb, var(--color-line) 34%, var(--color-paper))";
const SIDE_FACE = "color-mix(in srgb, var(--color-line) 72%, var(--color-paper))";
const DIE_FACE = "color-mix(in srgb, var(--color-line) 22%, var(--color-paper))";

const PHASES = [
  { name: "Fetch", short: "IF", color: C.accent },
  { name: "Decode", short: "ID", color: C.amber },
  { name: "Execute", short: "EX", color: C.good },
  { name: "Write back", short: "WB", color: C.muted },
];

const mod = (a: number, n: number) => ((a % n) + n) % n;

function pts(list: [number, number][]) {
  return list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

function Box({
  x,
  y,
  z,
  w,
  d,
  h,
  top,
  front,
  side,
  stroke = C.line,
  strokeWidth = 1.2,
}: {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  top: string;
  front: string;
  side: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  const p = (a: number, b: number, c: number) => P(x + a, y + b, z + c);
  const a0 = p(0, 0, 0);
  const b0 = p(w, 0, 0);
  const a1 = p(0, 0, h);
  const b1 = p(w, 0, h);
  const c0 = p(w, d, 0);
  const c1 = p(w, d, h);
  const d0 = p(0, d, 0);
  const d1 = p(0, d, h);
  return (
    <g>
      <polygon points={pts([d0, c0, c1, d1])} fill={side} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={pts([a1, b1, c1, d1])} fill={top} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <polygon points={pts([a0, b0, b1, a1])} fill={front} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
    </g>
  );
}

function packetStage(phi: number) {
  const q = mod(phi, 360);
  const stage = Math.min(3, Math.floor(q / 90));
  const t = (q - stage * 90) / 90;
  return { stage, t };
}

export function GpuPipeline({ p }: { p: Record<string, unknown> }) {
  const compact = Boolean(p.compact);
  const initialTheta = Number(p.theta ?? 0);
  const [theta, setTheta] = useState(Number.isFinite(initialTheta) ? mod(initialTheta, 360) : 0);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setTheta((t) => mod(t + dt * 36 * speed, 360));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  const phaseIndex = Math.min(3, Math.floor(mod(theta, 360) / 90));

  // per-warp state
  const warps = [0, 1, 2, 3].map((i) => {
    const phi = mod(theta + i * 90, 360);
    const { stage, t } = packetStage(phi);
    return { i, phi, stage, t };
  });
  const busy = [0, 0, 0, 0];
  for (const w of warps) busy[w.stage] = 1;

  // ---------- scene ----------
  const die = [P(0, 0, 0), P(770, 0, 0), P(770, 230, 0), P(0, 230, 0)];
  const grid: string[] = [];
  for (let x = 0; x <= 770; x += 55) grid.push(`M${P(x, 0, 0).join(" ")} L${P(x, 230, 0).join(" ")}`);
  for (let y = 0; y <= 230; y += 46) grid.push(`M${P(0, y, 0).join(" ")} L${P(770, y, 0).join(" ")}`);

  const scene = (
    <>
      {/* die */}
      <polygon points={pts(die)} fill={DIE_FACE} stroke={C.line} strokeWidth={1.4} />
      {grid.map((d, i) => (
        <path key={i} d={d} stroke={C.line} strokeWidth={0.7} opacity={0.5} />
      ))}

      {/* DRAM at the back */}
      {[40, 640].map((x) => (
        <Box
          key={x}
          x={x}
          y={0}
          z={0}
          w={90}
          d={44}
          h={34}
          top={TOP_FACE}
          front={C.paper}
          side={SIDE_FACE}
        />
      ))}
      <text x={P(85, 22, 56)[0]} y={P(85, 22, 56)[1]} textAnchor="middle" fontSize={9.5} fontFamily={FONT.mono} fill={C.muted}>
        DRAM
      </text>
      <text x={P(685, 22, 56)[0]} y={P(685, 22, 56)[1]} textAnchor="middle" fontSize={9.5} fontFamily={FONT.mono} fill={C.muted}>
        DRAM
      </text>

      {/* L2 slab */}
      <Box x={60} y={46} z={0} w={650} d={26} h={12} top={C.accentSoft} front={C.paper} side={SIDE_FACE} />
      <text x={P(80, 60, 24)[0]} y={P(80, 60, 24)[1]} fontSize={9.5} fontFamily={FONT.mono} fill={C.muted}>
        L2 CACHE
      </text>

      {/* memory traffic */}
      <path
        d={`M${P(110, 30, 20).join(" ")} L${P(250, 55, 14).join(" ")} L${P(135, 95, 40).join(" ")}`}
        fill="none"
        stroke={C.accent}
        strokeWidth={1.4}
        strokeDasharray="5 5"
        strokeDashoffset={-mod(theta, 20)}
        opacity={0.6}
      />

      {/* four pipeline stages */}
      {STAGE_X.map((x, i) => {
        const active = busy[i] === 1;
        const color = PHASES[i].color;
        const cx = P(x + W / 2, SY + D / 2, H + 32);
        return (
          <g key={x}>
            <Box
              x={x}
              y={SY}
              z={0}
              w={W}
              d={D}
              h={H}
              top={active ? C.accentSoft : TOP_FACE}
              front={C.paper}
              side={active ? "color-mix(in srgb, var(--color-accent) 22%, var(--color-paper))" : SIDE_FACE}
              stroke={active ? C.accent : C.line}
              strokeWidth={active ? 1.8 : 1.2}
            />
            <path
              d={`M${P(x + 8, SY, H).join(" ")} L${P(x + W - 8, SY, H).join(" ")}`}
              stroke={color}
              strokeWidth={active ? 4 : 2}
              opacity={active ? 1 : 0.3}
              strokeLinecap="round"
            />
            <text
              x={cx[0]}
              y={cx[1]}
              textAnchor="middle"
              fontSize={12}
              fontFamily={FONT.mono}
              fill={active ? C.accent : C.muted}
            >
              {PHASES[i].name.toUpperCase()}
            </text>
          </g>
        );
      })}

      {/* register file */}
      <Box x={610} y={150} z={0} w={130} d={40} h={30} top={TOP_FACE} front={C.paper} side={SIDE_FACE} />
      <text x={P(675, 170, 42)[0]} y={P(675, 170, 42)[1]} textAnchor="middle" fontSize={9.5} fontFamily={FONT.mono} fill={C.muted}>
        REGISTERS
      </text>

      {/* warp packets */}
      {warps.map((w) => {
        const x = STAGE_X[w.stage] + W / 2 - 13;
        const hop = w.t > 0.78 ? Math.sin(((w.t - 0.78) / 0.22) * Math.PI) * 10 : 0;
        const shadow = P(x + 13, SY + D / 2 + 8, 0);
        return (
          <g key={w.i} opacity={1}>
            <ellipse cx={shadow[0]} cy={shadow[1]} rx={18} ry={6} fill={C.ink} opacity={0.1} />
            <Box
              x={x}
              y={SY + D / 2 - 13}
              z={H + 14 + hop}
              w={26}
              d={26}
              h={18}
              top={PHASES[w.stage].color}
              front={PHASES[w.stage].color}
              side={C.ink}
              stroke={C.ink}
              strokeWidth={1}
            />
            <text
              x={P(x + 13, SY + D / 2, H + 48 + hop)[0]}
              y={P(x + 13, SY + D / 2, H + 48 + hop)[1]}
              textAnchor="middle"
              fontSize={8.5}
              fontFamily={FONT.mono}
              fill={C.muted}
            >
              W{w.i + 1}
            </text>
          </g>
        );
      })}

      {/* cycle chart */}
      {!compact ? (
        <g transform="translate(0 0)">
        {(() => {
          const cx = 120;
          const cw = 690;
          const cy = 405;
          const rowH = 15;
          const gap = 5;
          const seg = cw / 4;
          return (
            <g>
              <text x={cx} y={cy - 14} fontSize={9.5} fontFamily={FONT.mono} fill={C.muted} letterSpacing="0.1em">
                CLOCK CYCLE · ONE ROW PER WARP
              </text>
              {[0, 1, 2, 3].map((row) => {
                const w = warps[row];
                return (
                  <g key={row}>
                    <text
                      x={cx - 10}
                      y={cy + row * (rowH + gap) + rowH / 2 + 3}
                      textAnchor="end"
                      fontSize={9}
                      fontFamily={FONT.mono}
                      fill={C.muted}
                    >
                      W{row + 1}
                    </text>
                    {[0, 1, 2, 3].map((ph) => (
                      <rect
                        key={ph}
                        x={cx + ph * seg}
                        y={cy + row * (rowH + gap)}
                        width={seg - 2}
                        height={rowH}
                        rx={3}
                        fill={PHASES[ph].color}
                        opacity={w.stage === ph ? 0.85 : 0.28}
                      />
                    ))}
                  </g>
                );
              })}
              <line
                x1={cx + (mod(theta, 360) / 360) * cw}
                x2={cx + (mod(theta, 360) / 360) * cw}
                y1={cy - 4}
                y2={cy + 4 * (rowH + gap) + 2}
                stroke={C.ink}
                strokeWidth={1.4}
              />
              <circle cx={cx + (mod(theta, 360) / 360) * cw} cy={cy - 4} r={3.2} fill={C.ink} />
            </g>
          );
        })()}
        </g>
      ) : null}
    </>
  );

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="min-h-0 flex-1">
        <Canvas
          viewBox={compact ? "0 0 900 400" : "0 0 900 560"}
          caption="one clock cycle · four warps in flight · illustrative floorplan"
        >
          {scene}
        </Canvas>
      </div>

      <div className="rounded-xl border border-line bg-paper px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? "Pause" : "Play"}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-[12px] text-ink transition hover:border-muted/50"
          >
            {playing ? "❚❚" : "▶"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setTheta((t) => mod(Math.floor(t / 90) * 90 - 90, 360));
            }}
            className="rounded-lg border border-line px-2.5 py-1.5 text-[11px] text-muted transition hover:text-ink"
          >
            − phase
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setTheta((t) => mod(Math.floor(t / 90) * 90 + 90, 360));
            }}
            className="rounded-lg border border-line px-2.5 py-1.5 text-[11px] text-muted transition hover:text-ink"
          >
            + phase
          </button>

          <div className="mx-1 hidden items-center gap-1 sm:flex">
            {PHASES.map((ph, i) => (
              <button
                key={ph.name}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setTheta(i * 90);
                }}
                className={`flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[10px] transition ${
                  phaseIndex === i ? "bg-accent-soft text-accent" : "text-muted hover:text-ink"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: ph.color }} />
                {ph.short}
              </button>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-1">
            {[0.5, 1, 2].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] transition ${
                  speed === s ? "bg-ink text-cream" : "text-muted hover:text-ink"
                }`}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3">
          <input
            type="range"
            min={0}
            max={360}
            step={1}
            value={Math.round(mod(theta, 360))}
            onChange={(e) => {
              setPlaying(false);
              setTheta(Number(e.target.value));
            }}
            aria-label="Clock cycle"
            className="w-full accent-[var(--color-accent)]"
          />
        </div>

        <div className="mt-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-muted">
          <span>
            {PHASES[phaseIndex].name.toLowerCase()} · {Math.round(mod(theta, 360))}°
          </span>
          <span>4 warps · 1 instr / stage / cycle</span>
          <span>max IPC 4</span>
        </div>
      </div>
    </div>
  );
}
