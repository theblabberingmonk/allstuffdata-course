# AllStuffData

Free, visual-first lessons on how AI actually works. **18 tracks, 144 lessons mapped,
85 written** — no account, no paywall, no locked chapters.

The shape is a course player: **tracks → modules → lessons → short steps**, with one idea
and one animated visual per step.

## Status

| # | Track | Lessons | Written | State |
|---|---|---|---|---|
| 01 | Foundations | 8 | 8 | ✅ live |
| 02 | Math for AI | 8 | 8 | ✅ live |
| 03 | Neural nets from scratch | 10 | 10 | ✅ live |
| 04 | Transformers & LLMs | 10 | 10 | ✅ live |
| 05 | Training LLMs | 10 | 10 | ✅ live |
| 06 | Inference & serving | 9 | 0 | planned |
| 07 | Prompting & RAG | 8 | 0 | planned |
| 08 | Agents & harness | 10 | 10 | ✅ live |
| 09 | Coding agents (Claude Code) | 9 | 0 | planned |
| 10 | Image generation | 8 | 8 | ✅ live |
| 11 | Video generation | 6 | 6 | ✅ live |
| 12 | Audio & speech | 7 | 7 | ✅ live |
| 13 | Fine-tuning & LoRA | 8 | 8 | ✅ live |
| 14 | MLOps for AI | 8 | 0 | planned |
| 15 | Safety & red-teaming | 7 | 0 | planned |
| 16 | Capstone projects | 6 | 0 | planned |
| 17 | Open models & data | 6 | 0 | planned |
| 18 | AI hardware & GPUs | 6 | 0 | planned |

Every lesson title is public in `/curriculum`, including the ones still being written.
The roadmap is the product; nothing is hidden behind a signup.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # type-check + static generation (the gate)
npm start
```

## Routes

- `/` — landing page (tracks, status, the “why free” note)
- `/curriculum` — every track, module and lesson
- `/{track}/{lesson}` — e.g. `/transformers/3`, `/audio/2`
- `?step=3` — deep link to a step (1-based)
- `←` / `→` — move between steps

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
    visuals/                        # 18 SVG primitives + switch
  content/
    curriculum.ts                   # full syllabus (titles)
    lessons/                        # authored steps per track
      index.ts
    index.ts                        # merges plan + content, stats, navigation
    types.ts
  lib/
    progress.ts                     # localStorage (key: asd.progress.v2)
```

## Visual kit

`pipeline`, `table-vector`, `scatter-fit`, `loss-curve`, `gradient-ball`,
`training-loop`, `dual-curve`, `network-graph`, `function-plot`, `chain`,
`vector-space`, `matrix-grid`, `distribution-bars`, `token-grid`,
`attention-matrix`, `scaling-plot`, `pixel-grid`, `diffusion-strip`,
`lora-rank`, `waveform`.

Interactive: loss curve, gradient descent (learning rate + step), tokenizer,
attention rows, diffusion noise slider, LoRA rank slider.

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

1. Push to GitHub.
2. Import in Vercel — framework auto-detected, no env vars.
3. All written lessons are statically generated; no server or database on the free tier.

Rationale and roadmap: `docs/plans/2026-11-25-allstuffdata-design.md`.
