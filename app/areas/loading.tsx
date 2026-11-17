export default function Loading() {
  return (
    <main className="min-h-screen animate-pulse bg-white">
      <section className="bg-[#242124] px-5 py-30 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-5">
          <div className="h-4 w-32 rounded bg-white/10" />
          <div className="h-12 w-96 max-w-full rounded bg-white/10" />
          <div className="h-4 w-full max-w-xl rounded bg-white/10" />
        </div>
      </section>

      <section className="bg-[#fafafa] px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 space-y-3">
            <div className="h-4 w-28 rounded bg-zinc-200" />
            <div className="h-8 w-64 rounded bg-zinc-200" />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
              >
                <div className="h-60 bg-zinc-200" />

                <div className="flex items-center justify-between p-5">
                  <div className="h-5 w-3/4 rounded bg-zinc-200" />
                  <div className="size-9 rounded-full bg-zinc-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
