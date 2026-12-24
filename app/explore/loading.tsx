export default function ExploreLoading() {
  return (
    <main className="min-h-screen animate-pulse bg-white">
      {/* Hero */}
      <section className="bg-[#242124] px-5 py-30 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 h-4 w-40 rounded bg-white/10" />

          <div className="mb-3 h-4 w-44 rounded bg-[#D4AF37]/30" />

          <div className="h-12 w-72 max-w-full rounded-lg bg-white/10 sm:w-100" />

          <div className="mt-4 h-5 w-full max-w-2xl rounded bg-white/10" />
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        {/* Search and filters */}
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-zinc-200 p-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="h-12 rounded-xl bg-zinc-100 sm:col-span-2" />
          <div className="h-12 rounded-xl bg-zinc-100" />
          <div className="h-12 rounded-xl bg-zinc-100" />
        </div>

        {/* Results heading */}
        <div className="mt-10 flex items-center justify-between">
          <div className="h-7 w-48 rounded bg-zinc-100" />
          <div className="h-5 w-24 rounded bg-zinc-100" />
        </div>

        {/* Institute cards */}
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl border border-zinc-200"
            >
              <div className="h-48 bg-zinc-100" />

              <div className="space-y-4 p-5">
                <div className="h-6 w-3/4 rounded bg-zinc-100" />
                <div className="h-4 w-full rounded bg-zinc-100" />
                <div className="h-4 w-2/3 rounded bg-zinc-100" />
                <div className="h-10 w-32 rounded-lg bg-zinc-100" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
