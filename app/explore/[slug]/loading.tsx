export default function InstituteLoading() {
  return (
    <main className="min-h-screen animate-pulse bg-white">
      {/* Hero */}
      <section className="bg-[#242124] px-5 py-30 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 h-4 w-64 rounded bg-white/10" />

          <div className="mb-3 h-4 w-44 rounded bg-[#D4AF37]/30" />

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <div className="size-24 shrink-0 rounded-xl bg-white/10 sm:size-28" />

            <div className="flex-1 space-y-4">
              <div className="h-10 w-3/4 max-w-xl rounded bg-white/10" />
              <div className="h-5 w-full max-w-2xl rounded bg-white/10" />
              <div className="h-5 w-2/3 max-w-lg rounded bg-white/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_320px] lg:gap-16">
        <div className="space-y-16">
          {/* About */}
          <section className="space-y-6">
            <div className="h-9 w-64 rounded bg-zinc-100" />
            <div className="h-4 w-full rounded bg-zinc-100" />
            <div className="h-4 w-full rounded bg-zinc-100" />
            <div className="h-4 w-4/5 rounded bg-zinc-100" />
            <div className="h-4 w-2/3 rounded bg-zinc-100" />
          </section>

          {/* Courses */}
          <section>
            <div className="flex items-center justify-between border-b border-zinc-200 pb-5">
              <div className="h-9 w-64 rounded bg-zinc-100" />
              <div className="h-8 w-24 rounded-full bg-zinc-100" />
            </div>

            <div className="mt-8 space-y-6">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-zinc-200 p-6 sm:p-8"
                >
                  <div className="h-6 w-32 rounded-full bg-zinc-100" />
                  <div className="mt-4 h-7 w-3/4 rounded bg-zinc-100" />
                  <div className="mt-3 h-4 w-1/3 rounded bg-zinc-100" />

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="h-20 rounded-xl bg-zinc-100" />
                    <div className="h-20 rounded-xl bg-zinc-100" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="h-fit rounded-2xl border border-zinc-200 p-6">
          <div className="h-6 w-48 rounded bg-zinc-100" />

          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="mt-7 space-y-3">
              <div className="h-4 w-24 rounded bg-zinc-100" />
              <div className="flex flex-wrap gap-2">
                <div className="h-8 w-24 rounded-full bg-zinc-100" />
                <div className="h-8 w-28 rounded-full bg-zinc-100" />
                <div className="h-8 w-20 rounded-full bg-zinc-100" />
              </div>
            </div>
          ))}
        </aside>
      </div>
    </main>
  );
}
