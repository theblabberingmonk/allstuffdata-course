import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col justify-center px-6">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Nothing here yet.</h1>
      <p className="mt-3 text-sm leading-relaxed text-muted">
        That lesson does not exist — or it is still being written. The Foundations track is the
        place to start.
      </p>
      <Link
        href="/foundations/1"
        className="mt-6 w-fit rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-cream"
      >
        Go to lesson 1
      </Link>
    </main>
  );
}
