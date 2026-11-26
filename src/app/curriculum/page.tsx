import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { stats, tracks } from "@/content";
import type { TrackStatus } from "@/content/types";

export const metadata = {
  title: "Curriculum",
  description: "Every track and lesson on AllStuffData — free, with no paywalled chapters.",
};

const STATUS: Record<TrackStatus, { label: string; tone: string }> = {
  live: { label: "Live", tone: "text-good border-good/35 bg-good/10" },
  building: { label: "Building", tone: "text-amber border-amber/40 bg-amber/10" },
  planned: { label: "Planned", tone: "text-muted border-line bg-cream/60" },
};

export default function CurriculumPage() {
  return (
    <AppShell>
      <div className="px-4 py-8 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-[1080px]">
          <header className="border-b border-line pb-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">The whole map</p>
            <h1 className="mt-2 text-[30px] font-semibold tracking-tight sm:text-[38px]">Curriculum</h1>
            <p className="mt-3 max-w-[620px] text-[14px] leading-relaxed text-muted">
              {stats.tracks} tracks, {stats.modules} modules, {stats.lessons} lessons. Every title is
              listed — including the ones still being written. {stats.ready} lessons are ready to read
              today; the rest are marked <span className="font-mono text-[11px]">soon</span>.
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {tracks.map((t) => (
                <a
                  key={t.slug}
                  href={`#${t.slug}`}
                  className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[10px] text-muted transition hover:border-accent/40 hover:text-ink"
                >
                  {t.number} {t.title}
                </a>
              ))}
            </div>
          </header>

          <div className="mt-8 space-y-5">
            {tracks.map((track) => {
              const status = STATUS[track.status];
              return (
                <section
                  key={track.slug}
                  id={track.slug}
                  className="scroll-mt-20 rounded-2xl border border-line bg-paper p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] text-muted">{track.number}</span>
                        <h2 className="text-[20px] font-semibold tracking-tight">{track.title}</h2>
                        <span className={`rounded-full border px-2 py-[1px] font-mono text-[8.5px] uppercase tracking-wide ${status.tone}`}>
                          {status.label}
                        </span>
                      </div>
                      <p className="mt-1.5 max-w-[640px] text-[12.5px] leading-relaxed text-muted">{track.blurb}</p>
                    </div>
                    <div className="text-right font-mono text-[10px] text-muted">
                      <div>
                        {track.readyCount}/{track.lessons.length} written
                      </div>
                      <div className="text-muted/70">{track.modules.length} modules</div>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                    {track.modules.map((mod) => {
                      const moduleLessons = track.lessons.filter((l) => l.moduleId === mod.id);
                      return (
                        <div key={mod.id}>
                          <h3 className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">
                            {String(track.modules.indexOf(mod) + 1).padStart(2, "0")} · {mod.title}
                          </h3>
                          <ul className="mt-2 space-y-0.5">
                            {moduleLessons.map((lesson) => (
                              <li key={lesson.slug}>
                                {lesson.ready ? (
                                  <Link
                                    href={`/${track.slug}/${lesson.slug}`}
                                    className="group flex items-start gap-2 rounded-md px-1.5 py-1 transition hover:bg-cream/60"
                                  >
                                    <span className="mt-[1px] w-5 shrink-0 font-mono text-[9.5px] text-muted/80">
                                      {String(lesson.order).padStart(2, "0")}
                                    </span>
                                    <span className="flex-1 text-[12.5px] leading-snug text-ink/85 group-hover:text-ink">
                                      {lesson.title}
                                    </span>
                                    <span className="font-mono text-[9px] text-accent opacity-0 transition group-hover:opacity-100">
                                      open →
                                    </span>
                                  </Link>
                                ) : (
                                  <div className="flex items-start gap-2 px-1.5 py-1">
                                    <span className="mt-[1px] w-5 shrink-0 font-mono text-[9.5px] text-muted/50">
                                      {String(lesson.order).padStart(2, "0")}
                                    </span>
                                    <span className="flex-1 text-[12.5px] leading-snug text-muted/60">{lesson.title}</span>
                                    <span className="font-mono text-[8.5px] uppercase tracking-wide text-muted/40">soon</span>
                                  </div>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          <footer className="mt-10 rounded-2xl border border-line bg-paper p-5">
            <p className="text-[13px] leading-relaxed text-muted">
              Written lessons are complete lessons, not samples. The order above is the recommended
              path, but every track stands on its own. If you find a mistake, that is a bug — tell us
              and it gets fixed.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/foundations/1" className="rounded-lg bg-ink px-4 py-2 text-[12px] font-semibold text-cream">
                Start at lesson 1
              </Link>
              <Link
                href="/math/1"
                className="rounded-lg border border-line px-4 py-2 text-[12px] font-semibold text-ink transition hover:border-muted/50"
              >
                Jump to the maths
              </Link>
            </div>
          </footer>
        </div>
      </div>
    </AppShell>
  );
}
