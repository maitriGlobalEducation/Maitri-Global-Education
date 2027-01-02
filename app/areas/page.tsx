import { connectDB } from "@/lib/mongodb";
import ExploreArea from "@/models/ExploreArea";

import Image from "next/image";
import Link from "next/link";

import { ArrowRight, GraduationCap } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AreasPage() {
  await connectDB();

  const areas = await ExploreArea.find({})
    .select("name slug image")
    .sort({ name: 1 })
    .lean();

  return (
    <main data-navbar-theme="dark" className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#242124] px-5 py-20 text-white sm:px-8 lg:py-30">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center gap-2 text-sm text-white/50">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>

            <span>/</span>

            <span className="text-[#D4AF37]">Areas</span>
          </div>

          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-2 text-sm font-medium text-[#D4AF37]">
              <GraduationCap size={19} />
              Explore Your Opportunities
            </div>

            <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Discover Your Area of Interest
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/65">
              Explore different fields of study, discover universities, and find
              academic opportunities that align with your interests and
              ambitions.
            </p>
          </div>
        </div>
      </section>

      {/* Areas Listing */}
      <section className="bg-[#fafafa] px-5 py-16 sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-10">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#A77B22]">
              Find Your Path
            </p>

            <h2 className="text-2xl font-semibold text-zinc-900 sm:text-3xl">
              Explore Career Areas
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-500 sm:text-base">
              Browse through our areas of interest to discover universities and
              educational opportunities in each field.
            </p>
          </div>

          {/* Areas Grid */}
          {areas.length === 0 ? (
            <div className="rounded-xl border border-zinc-200 bg-white px-6 py-16 text-center">
              <GraduationCap
                size={38}
                strokeWidth={1.3}
                className="mx-auto text-zinc-300"
              />

              <h3 className="mt-5 text-lg font-semibold text-zinc-900">
                No areas available yet
              </h3>

              <p className="mt-2 text-sm text-zinc-500">
                We're currently updating our areas of study. Please check back
                soon.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {areas.map((area) => (
                <Link
                  key={String(area._id)}
                  href={`/areas/${area.slug}`}
                  className="
                    group overflow-hidden rounded-xl
                    border border-zinc-200 bg-white
                    transition-colors duration-200
                    hover:border-[#D4AF37]
                    hover:shadow-sm
                    focus-visible:outline-2
                    focus-visible:outline-offset-2
                    focus-visible:outline-[#D4AF37]
                  "
                >
                  {/* Area Image */}
                  <div className="relative flex h-60 items-center justify-center bg-white p-4">
                    {area.image?.url ? (
                      <Image
                        src={area.image.url}
                        alt={area.name}
                        fill
                        className="object-contain p-3"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-zinc-300">
                        <GraduationCap size={44} strokeWidth={1.2} />
                      </div>
                    )}
                  </div>

                  {/* Area Details */}
                  <div className="flex items-center justify-between gap-4 p-5">
                    <h3 className="text-base font-semibold leading-6 text-zinc-900 transition-colors group-hover:text-[#A77B22]">
                      {area.name}
                    </h3>

                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors group-hover:border-[#D4AF37] group-hover:text-[#A77B22]">
                      <ArrowRight size={17} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
