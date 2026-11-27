# AllStuffData

Free, visual-first lessons on how AI actually works. **18 tracks, 144 lessons, all written**
— no account, no paywall, no locked chapters.

The shape is a course player: **tracks → modules → lessons → short steps**, with one idea
and one animated visual per step.

## Status

| # | Track | Lessons | State |
|---|---|---|---|
| 01 | Foundations | 8 | ✅ live |
| 02 | Math for AI | 8 | ✅ live |
| 03 | Neural nets from scratch | 10 | ✅ live |
| 04 | Transformers & LLMs | 10 | ✅ live |
| 05 | Training LLMs | 10 | ✅ live |
| 06 | Inference & serving | 9 | ✅ live |
| 07 | Prompting & RAG | 8 | ✅ live |
| 08 | Agents & harness | 10 | ✅ live |
| 09 | Coding agents (Claude Code) | 9 | ✅ live |
| 10 | Image generation | 8 | ✅ live |
| 11 | Video generation | 6 | ✅ live |
| 12 | Audio & speech | 7 | ✅ live |
| 13 | Fine-tuning & LoRA | 8 | ✅ live |
| 14 | MLOps for AI | 8 | ✅ live |
| 15 | Safety & red-teaming | 7 | ✅ live |
| 16 | Capstone projects | 6 | ✅ live |
| 17 | Open models & data | 6 | ✅ live |
| 18 | AI hardware & GPUs | 6 | ✅ live |

**144 / 144 written.** Every lesson is a real page with 4–6 steps, a visual, and usually
pseudocode. 600 steps total.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # type-check + static generation (the gate)
npm start
```

## Routes

- `/` — landing page
- `/curriculum` — every track, module and lesson
- `/labs` — interactive 3D drafting sheets (Inkworks)
- `/{track}/{lesson}` — e.g. `/transformers/3`, `/audio/2`
- `?step=3` — deep link to a step (1-based)
- `←` / `→` — move between steps

## 3D Lab

`/labs` is a native interactive lab of a GPU instruction pipeline: scrub the clock,
step a phase, and watch four warps overlap across fetch, decode, execute and write back.

- Built entirely from this site's SVG primitives, colour tokens and controls. No iframe,
  no vendored 3D kit, no second design language.
- The interaction model (one driver angle, phase stepping, a scrubbable cycle chart,
  labelled parts) is inspired by the MIT Inkworks skill; the scene, component and copy
  here are original.
- It is also a regular visual: hardware lesson 1 embeds the same `<GpuPipeline />`
  component, so the lab and the course cannot drift apart.

## Structure

```
src/
  app/
    page.tsx                        # landing
    curriculum/page.tsx             # full syllabus
    [track]/[lesson]/page.tsx       # static lesson route
  components/
    AppShell, TopBar, Sidebar       # chrome
    LessonView                      # step state, keyboard nav, deep links
    visuals/                        # 31 SVG primitives + switch
  app/labs/page.tsx                 # native GPU pipeline lab
  components/visuals/gpu-pipeline.tsx  # shared by /labs and hardware lesson 1
  content/
    curriculum.ts                   # the syllabus
    lessons/                        # authored steps per track
      foundations, math, neural-nets, transformers, training-llms,
      inference, prompting-rag, agents, coding-agents, image-gen,
      video-gen, audio, finetuning, mlops, safety, open-models,
      hardware, capstone
    index.ts                        # merges plan + content, stats, navigation
  lib/
    progress.ts                     # localStorage (key: asd.progress.v2)
```

## Visual kit

`pipeline`, `table-vector`, `scatter-fit`, `loss-curve`, `gradient-ball`,
`training-loop`, `dual-curve`, `network-graph`, `function-plot`, `chain`,
`vector-space`, `matrix-grid`, `distribution-bars`, `token-grid`,
`attention-matrix`, `scaling-plot`, `pixel-grid`, `diffusion-strip`,
`lora-rank`, `waveform`, `flow`, `agent-loop`, `rag-flow`, `kv-cache`,
`latency-budget`, `gate-diagram`, `quant-scale`, `transformer-block`,
`training-stages`, `threat-map`, `ml-pipeline`.

Interactive: loss curve, gradient descent (learning-rate slider + step button),
tokenizer (click tokens), attention matrix (click a query row), diffusion
(noise slider), LoRA (rank slider).

All primitives share one `Canvas` (card, grid, vignette, caption) and the same colour
tokens, so new lessons feel native instead of bolted on.

## Adding a lesson

1. Add the title to the right module in `content/curriculum.ts`.
2. Add the steps under that numeric slug in `content/lessons/<track>.ts`.
3. Use an existing visual kind, or add a primitive and a case to the switch.

A step is data:

```ts
{
  id: "slope",
  title: "The slope is a direction",
  kicker: "Concept",
  body: ["…", "…"],
  visual: { kind: "gradient-ball", props: { w: 7.6, lr: 0.35, steps: 3 } },
  notice: { tone: "warn", text: "…" },
  pseudocode: "grad = dLoss/dw",
}
```

## Progress

localStorage only, key `asd.progress.v2`, shape
`{ maxStep: { "track/lesson": n } }`. A lesson counts as complete once its last step is
reached. `readProgress` / `writeProgress` are the only storage touch points.

Later: Clerk for auth, Supabase `progress(user_id, max_step jsonb, updated_at)`, merge
with `max(local, remote)`. No content lives in the database — lessons are static files,
which keeps the free tier free.

## Deploy

**Live:** https://theblabberingmonk.github.io/allstuffdata-course/

- **GitHub Pages** — `.github/workflows/pages.yml` builds a static export under the
  repo subpath (`GITHUB_PAGES=true`) and deploys on every push to `main`.
- **Vercel** — import the repo; framework auto-detected, no env vars. The Pages
  basePath/export only activates when `GITHUB_PAGES=true`.
- All 144 lessons are statically generated; no server or database on the free tier.

Rationale and roadmap: `docs/plans/2026-11-25-allstuffdata-design.md`.
