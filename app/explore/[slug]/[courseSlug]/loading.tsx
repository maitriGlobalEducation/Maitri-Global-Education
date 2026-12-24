export default function CourseLoading() {
  return (
    <main className="min-h-screen animate-pulse bg-white">
      {/* Hero */}
      <section className="bg-[#242124] px-5 py-30 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 h-4 w-80 max-w-full rounded bg-white/10" />

          <div className="mb-3 h-4 w-32 rounded bg-[#D4AF37]/30" />

          <div className="h-12 w-full max-w-3xl rounded-lg bg-white/10" />

          <div className="mt-4 h-5 w-64 rounded bg-white/10" />

          <div className="mt-8 flex flex-wrap gap-3">
            <div className="h-9 w-36 rounded-full bg-white/10" />
            <div className="h-9 w-28 rounded-full bg-white/10" />
            <div className="h-9 w-24 rounded-full bg-[#D4AF37]/30" />
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_340px] lg:gap-16">
        {/* Course description */}
        <section className="space-y-7">
          <div className="h-9 w-64 rounded bg-zinc-100" />

          <div className="space-y-4">
            <div className="h-4 w-full rounded bg-zinc-100" />
            <div className="h-4 w-full rounded bg-zinc-100" />
            <div className="h-4 w-5/6 rounded bg-zinc-100" />
            <div className="h-4 w-4/5 rounded bg-zinc-100" />
          </div>

          <div className="h-64 w-full rounded-2xl bg-zinc-100" />

          <div className="space-y-4">
            <div className="h-4 w-full rounded bg-zinc-100" />
            <div className="h-4 w-full rounded bg-zinc-100" />
            <div className="h-4 w-3/4 rounded bg-zinc-100" />
          </div>
        </section>

        {/* Sidebar */}
        <aside className="h-fit rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
          <div className="h-6 w-48 rounded bg-zinc-200" />

          <div className="mt-7 space-y-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="space-y-2">
                <div className="h-4 w-24 rounded bg-zinc-200" />
                <div className="h-5 w-40 rounded bg-zinc-200" />
              </div>
            ))}
          </div>

          <div className="mt-7 border-t border-zinc-200 pt-6">
            <div className="h-5 w-48 rounded bg-zinc-200" />

            <div className="mt-5 space-y-5">
              {Array.from({ length: 2 }).map((_, index) => (
                <div key={index} className="space-y-3">
                  <div className="h-5 w-36 rounded bg-zinc-200" />
                  <div className="h-4 w-24 rounded bg-zinc-200" />
                  <div className="flex gap-2">
                    <div className="h-7 w-16 rounded-full bg-zinc-200" />
                    <div className="h-7 w-20 rounded-full bg-zinc-200" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
