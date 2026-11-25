# AllStuffData

Byte-sized, visual-first lessons on how AI actually works — learning, LLMs, agents, image
models, fine-tuning. Built like a course player: **tracks → lessons → short steps**, one
idea and one animated visual per step.

Live target: `allstuffdata.vercel.app` (not deployed yet).

## Status

| Track | Lessons | State |
|---|---|---|
| 01 Foundations | 8 | ✅ written, all visuals implemented |
| 02 Neural nets from scratch | 10 | planned |
| 03 Tokens & inference | 7 | planned |
| 04 Training LLMs | 9 | planned |
| 05 Prompting & RAG | 7 | planned |
| 06 Agentic dev | 8 | planned |
| 07 Coding agents (Claude Code) | 8 | planned |
| 08 Image generation | 7 | planned |
| 09 LoRA & fine-tuning | 6 | planned |

Foundations is complete: 47 steps across 8 lessons, with interactive loss and
gradient-descent visualisations.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # type-check + static generation (the gate)
npm start
```

## Structure

```
src/
  app/
    foundations/[lesson]/page.tsx   # static lesson route
    layout.tsx, page.tsx            # redirects / → /foundations/1
    globals.css                     # Tailwind v4 theme tokens + dark theme
  components/
    AppShell, TopBar, Sidebar       # chrome
    LessonView                      # step state, keyboard nav, deep links
    visuals/                        # 8 reusable SVG primitives + switch
  content/
    types.ts                        # Lesson / LessonStep / VisualKind
    tracks.ts                       # all 9 tracks (8 marked "soon")
    foundations.ts                  # track 01 content
  lib/
    progress.ts                     # localStorage progress + useProgress()
```

**Content is data.** A lesson is `{ slug, order, title, steps[] }`; each step names a
`visual.kind` and passes props. Adding a lesson means editing `foundations.ts`, not
writing a page.

**One visual kit.** `pipeline`, `table-vector`, `scatter-fit`, `loss-curve`,
`gradient-ball`, `training-loop`, `dual-curve`, `network-graph` — all share the same
`Canvas` wrapper and colour tokens, so they look like one system.

## Routes

- `/` → redirects to `/foundations/1`
- `/foundations/[1-8]` — a lesson
- `/foundations/4?step=3` — deep link to a step (1-based)
- `←` / `→` move between steps

## Progress (no accounts yet)

Progress lives in `localStorage` under `asd.progress.v1` as
`{ maxStep: Record<lessonSlug, number> }`. A lesson counts as complete once its last
step is reached. `readProgress` / `writeProgress` are the only storage touch points, so
Clerk + Supabase sync can be added later without touching components.

## Deploy

1. Push the repo to GitHub.
2. Import it in Vercel (framework auto-detected, no env vars needed).
3. Every route is statically generated — no server work, no database, free tier.

Later, when accounts are added:

- **Clerk** for auth (free to 10k MAU).
- **Supabase** table `progress(user_id text primary key, max_step jsonb, updated_at)`.
- Merge on sign-in: `max(localMaxStep, remoteMaxStep)`.

## Design notes

Warm paper + ink + a single indigo accent, with an amber highlight for "error" and green
for "success". Dark theme swaps CSS variables under `[data-theme="dark"]`; no duplicated
styles. The visual language is deliberately its own — not a pixel copy of the reference
site it takes its structure from.

Full design rationale: `docs/plans/2026-11-25-allstuffdata-design.md`.
