export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 text-center">
        <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1 text-sm text-orange-400">
          🚗 Built for Modern Garages
        </span>

        <h1 className="mt-8 text-6xl font-bold tracking-tight">
          PitLane
        </h1>

        <p className="mt-4 max-w-2xl text-xl text-zinc-400">
          The Operating System for Modern Garages.
        </p>

        <p className="mt-6 max-w-3xl text-zinc-500">
          Manage customers, vehicles, job cards, inventory,
          invoices and service reminders — all from one platform.
        </p>

        <div className="mt-10 flex gap-4">
          <button className="rounded-xl bg-orange-500 px-6 py-3 font-semibold hover:bg-orange-600">
            Start Free Trial
          </button>

          <button className="rounded-xl border border-zinc-700 px-6 py-3 hover:bg-zinc-900">
            Book Demo
          </button>
        </div>
      </section>
    </main>
  );
}