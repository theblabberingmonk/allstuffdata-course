import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { GpuPipeline } from "@/components/visuals/gpu-pipeline";

export const metadata = {
  title: "GPU pipeline lab",
  description:
    "An interactive, native diagram of a GPU instruction pipeline: fetch, decode, execute, write back.",
};

export default function LabsPage() {
  return (
    <AppShell>
      <div className="px-4 py-6 lg:px-8 lg:py-8">
        <div className="mx-auto max-w-[1180px]">
          <header className="border-b border-line pb-5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              <span className="rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 text-accent">
                Lab 001
              </span>
              <span>Native interactive diagram</span>
            </div>
            <h1 className="mt-3 text-[28px] font-semibold tracking-tight sm:text-[34px]">
              A GPU is a pipeline, not a brain
            </h1>
            <p className="mt-2 max-w-[720px] text-[13.5px] leading-relaxed text-muted">
              One clock cycle, four stages, four warps a quarter cycle apart. Scrub the cycle or step
              a phase and watch instructions overlap. The floorplan is illustrative; the pipeline
              behaviour is not.
            </p>
          </header>

          <section className="mt-5 h-[420px] sm:h-[600px] lg:h-[640px]">
            <GpuPipeline p={{}} />
          </section>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {[
              {
                t: "Four stages, one clock",
                d: "Fetch, decode, execute and write back are slices of the same cycle. The chart at the bottom shows which stage each warp is in.",
              },
              {
                t: "Overlap hides latency",
                d: "Each warp is 90° behind the last, so every stage has work. That is the whole trick: throughput comes from keeping stages busy.",
              },
              {
                t: "Memory is the long path",
                d: "The dashed path is DRAM → L2 → fetch. Real kernels stall here far more often than they stall on arithmetic.",
              },
            ].map((item) => (
              <div key={item.t} className="rounded-xl border border-line bg-paper p-4">
                <h2 className="text-[13.5px] font-semibold">{item.t}</h2>
                <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{item.d}</p>
              </div>
            ))}
          </div>

          <section className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-paper px-4 py-3">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-muted">Keep going</p>
              <p className="mt-0.5 text-[12.5px] text-muted">
                The hardware track covers memory bandwidth, VRAM arithmetic and cost per token.
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/hardware/1" className="text-[12px] font-medium text-accent hover:underline">
                Hardware track →
              </Link>
              <Link href="/inference/2" className="text-[12px] font-medium text-muted hover:text-ink">
                KV cache →
              </Link>
            </div>
          </section>

          <footer className="mt-8 text-[11px] leading-relaxed text-muted">
            The stepped-sheet interaction is inspired by{" "}
            <a
              href="https://github.com/Moh4696/inkworks-skill"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-line underline-offset-2 hover:text-ink"
            >
              Inkworks
            </a>{" "}
            (MIT). This lab is built from scratch with this site&apos;s own SVG system — no vendored
            kit, no iframe, no second design language.
          </footer>
        </div>
      </div>
    </AppShell>
  );
}
