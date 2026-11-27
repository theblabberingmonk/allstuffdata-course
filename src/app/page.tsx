import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { firstReadyLesson, stats, tracks } from "@/content";

const STATUS_COPY = {
  live: { label: "Live", tone: "text-good border-good/35 bg-good/10" },
  building: { label: "Building", tone: "text-amber border-amber/40 bg-amber/10" },
  planned: { label: "Planned", tone: "text-muted border-line bg-cream/60" },
} as const;

export default function Home() {
  return (
    <AppShell>
      <div className="px-4 py-8 lg:px-10 lg:py-12">
        <div className="mx-auto max-w-[1120px]">
          <section className="relative overflow-hidden rounded-3xl border border-line bg-paper px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
            <div className="canvas-grid pointer-events-none absolute inset-0 opacity-70" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                <span className="rounded-full border border-good/35 bg-good/10 px-2.5 py-1 text-good">always free</span>
                <span className="rounded-full border border-line px-2.5 py-1">no account</span>
                <span className="rounded-full border border-line px-2.5 py-1">no paywall</span>
              </div>

              <h1 className="mt-6 max-w-[760px] text-[34px] font-semibold leading-[1.05] tracking-tight sm:text-[46px] lg:text-[56px]">
                Everything about AI.
                <br />
                <span className="text-muted">Nothing behind a paywall.</span>
              </h1>

              <p className="mt-5 max-w-[560px] text-[15px] leading-relaxed text-muted">
                Short, visual lessons that take you from “what is a model?” to training LLMs, building
                agents, generating images and shipping fine-tunes. Written for developers, not
                researchers — and free for anyone who wants to learn.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/foundations/1"
                  className="rounded-xl bg-ink px-5 py-3 text-[13px] font-semibold text-cream transition hover:opacity-85"
                >
                  Start with Foundations →
                </Link>
                <Link
                  href="/curriculum"
                  className="rounded-xl border border-line bg-paper px-5 py-3 text-[13px] font-semibold text-ink transition hover:border-muted/50"
                >
                  See the full curriculum
                </Link>
              </div>

              <dl className="mt-10 grid max-w-[620px] grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
                {[
                  { k: "Tracks", v: stats.tracks },
                  { k: "Modules", v: stats.modules },
                  { k: "Lessons planned", v: stats.lessons },
                  { k: "Written now", v: stats.ready },
                ].map((s) => (
                  <div key={s.k} className="bg-paper px-4 py-3">
                    <dt className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">{s.k}</dt>
                    <dd className="mt-1 font-mono text-[20px] font-semibold">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <Link
            href="/labs"
            className="group mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-paper px-5 py-4 transition hover:border-accent/40"
          >
            <span className="rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
              New · Interactive lab
            </span>
            <span className="min-w-0 flex-1 text-[13px] text-muted">
              <span className="font-semibold text-ink">A GPU is a pipeline, not a brain</span> — scrub the
              clock and watch four warps overlap across fetch, decode, execute and write back.
            </span>
            <span className="font-mono text-[11px] text-accent transition group-hover:translate-x-0.5">
              open lab →
            </span>
          </Link>

          <section className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">Where to start</p>
                <h2 className="mt-1 text-[22px] font-semibold tracking-tight">
                  {tracks.filter((t) => t.status === "live").length} tracks, written end to end
                </h2>
              </div>
              <Link href="/curriculum" className="text-[12.5px] font-medium text-accent hover:underline">
                All {stats.tracks} tracks →
              </Link>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {tracks
                .filter((t) => t.status === "live")
                .map((t) => {
                  const first = firstReadyLesson(t.slug);
                  return (
                    <Link
                      key={t.slug}
                      href={first ? `/${t.slug}/${first.slug}` : "/curriculum"}
                      className="group rounded-2xl border border-line bg-paper p-5 transition hover:border-accent/40"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] text-muted">{t.number}</span>
                        <span className={`rounded-full border px-2 py-[2px] font-mono text-[9px] uppercase tracking-wide ${STATUS_COPY.live.tone}`}>
                          {t.readyCount}/{t.lessons.length} written
                        </span>
                      </div>
                      <h3 className="mt-3 text-[19px] font-semibold tracking-tight">{t.title}</h3>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{t.blurb}</p>
                      <p className="mt-4 font-mono text-[10.5px] text-muted">
                        {t.modules.length} modules · {t.lessons.length} lessons
                      </p>
                    </Link>
                  );
                })}
            </div>
          </section>

          <section className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">The whole map</p>
                <h2 className="mt-1 text-[22px] font-semibold tracking-tight">
                  {stats.tracks} tracks, in public
                </h2>
              </div>
              <p className="max-w-[420px] text-[12px] leading-relaxed text-muted">
                Planned lessons are listed with their titles. Nothing is hidden until you pay — the
                roadmap is the product.
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {tracks.map((t) => {
                const first = firstReadyLesson(t.slug);
                const status = STATUS_COPY[t.status];
                const inner = (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-muted">{t.number}</span>
                      <span className={`rounded-full border px-2 py-[1px] font-mono text-[8.5px] uppercase tracking-wide ${status.tone}`}>
                        {status.label}
                      </span>
                    </div>
                    <h3 className={`mt-2 text-[14.5px] font-semibold tracking-tight ${t.status === "planned" ? "text-ink/80" : ""}`}>
                      {t.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[11.5px] leading-relaxed text-muted">{t.short}</p>
                    <p className="mt-3 font-mono text-[9.5px] text-muted/80">
                      {t.lessons.length} lessons
                      {t.readyCount > 0 ? ` · ${t.readyCount} written` : ""}
                    </p>
                  </>
                );

                return first ? (
                  <Link
                    key={t.slug}
                    href={`/${t.slug}/${first.slug}`}
                    className="rounded-xl border border-line bg-paper p-4 transition hover:border-accent/40"
                  >
                    {inner}
                  </Link>
                ) : (
                  <Link
                    key={t.slug}
                    href={`/curriculum#${t.slug}`}
                    className="rounded-xl border border-dashed border-line bg-cream/40 p-4 transition hover:border-muted/40"
                  >
                    {inner}
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="mt-12 rounded-2xl border border-line bg-paper p-6 sm:p-8">
            <h2 className="text-[18px] font-semibold tracking-tight">Why free?</h2>
            <div className="mt-3 grid gap-4 text-[13px] leading-relaxed text-muted sm:grid-cols-3">
              <p>
                Understanding AI is becoming a basic literacy. Charging rent on the explanation is how
                you get a field of people who can use the tools but cannot reason about them.
              </p>
              <p>
                The material here is sequenced, visual, and written to be read in ten-minute sittings.
                No upsell, no locked chapters, no “pro” badge on the thing you actually need.
              </p>
              <p>
                Progress lives in your browser, so there is nothing to sign up for. If accounts arrive
                later, they will be for syncing across devices — not for opening doors.
              </p>
            </div>
          </section>
        </div>
      </div>
    </AppShell>
  );
}
