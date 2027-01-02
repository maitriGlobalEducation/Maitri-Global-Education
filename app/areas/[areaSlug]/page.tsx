import { notFound } from "next/navigation";

import { connectDB } from "@/lib/mongodb";
import ExploreArea from "@/models/ExploreArea";
import ExploreInstitute from "@/models/ExploreInstitute";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ areaSlug: string }>;
};

export default async function ExploreAreaPage({ params }: Props) {
  const { areaSlug } = await params;

  await connectDB();

  const area = await ExploreArea.findOne({
    slug: areaSlug.toLowerCase().trim(),
  })
    .select("name slug image")
    .lean();

  if (!area) {
    notFound();
  }

  const institutes = await ExploreInstitute.find({
    "areas.areaId": area._id,
    status: "published",
  })
    .select("name slug logo.url shortDescription")
    .sort({ sortOrder: 1, name: 1 })
    .lean();

  return (
    <main data-navbar-theme="dark" className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#242124] px-5 py-20 text-white sm:px-8 lg:py-30">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center gap-2 text-sm text-white/50">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>

            <span>/</span>

            <Link href={"/areas"}>Areas</Link>

            <span>/</span>

            <span className="text-[#D4AF37]">{area.name}</span>
          </div>

          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-2 text-sm font-medium text-[#D4AF37]">
              <GraduationCap size={19} />
              Explore Universities
            </div>

            <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              {area.name}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/65">
              Discover universities offering programs in {area.name}. Explore
              institutions and find the right place for your academic journey.
            </p>
          </div>
        </div>
      </section>

      {/* Universities */}
      <section
        id="universities"
        className="scroll-mt-20 bg-[#fafafa] px-5 py-16 sm:px-8 lg:py-20"
      >
        <div className="mx-auto max-w-7xl">
          {/* Section heading */}
          <div className="mb-10">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#A77B22]">
              Explore Institutions
            </p>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-semibold text-zinc-900 sm:text-3xl">
                  Universities in {area.name}
                </h2>

                <p className="mt-2 text-sm text-zinc-500">
                  Find an institution that matches your academic interests.
                </p>
              </div>

              <span className="text-sm text-zinc-500">
                Showing {institutes.length}{" "}
                {institutes.length === 1 ? "result" : "results"}
              </span>
            </div>
          </div>

          {/* Institute listing */}
          {institutes.length === 0 ? (
            <div className="rounded-xl border border-zinc-200 bg-white px-6 py-16 text-center">
              <GraduationCap
                size={36}
                strokeWidth={1.5}
                className="mx-auto text-zinc-400"
              />

              <h3 className="mt-5 text-lg font-semibold text-zinc-900">
                No universities available yet
              </h3>

              <p className="mt-2 text-sm text-zinc-500">
                We're currently updating our listings. Please check back soon.
              </p>

              <Link
                href="/"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#A77B22] hover:text-[#8A6420]"
              >
                Back to Home
                <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {institutes.map((institute) => (
                <Link
                  key={String(institute._id)}
                  href={`/areas/${areaSlug}/${institute.slug}`}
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
                  {/* University logo */}
                  <div className="relative flex h-48 items-center justify-center border-b border-zinc-100 bg-white p-8">
                    {institute.logo?.url ? (
                      <Image
                        src={institute.logo.url}
                        alt={institute.name}
                        fill
                        className="object-contain p-8"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-zinc-300">
                        <GraduationCap size={38} strokeWidth={1.3} />
                        <span className="text-xs text-zinc-400">
                          University
                        </span>
                      </div>
                    )}
                  </div>

                  {/* University details */}
                  <div className="p-5">
                    <h3 className="text-base font-semibold leading-6 text-zinc-900 transition-colors group-hover:text-[#A77B22]">
                      {institute.name}
                    </h3>

                    {institute.shortDescription && (
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-500">
                        {institute.shortDescription}
                      </p>
                    )}

                    <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-4">
                      <span className="text-sm font-medium text-[#A77B22]">
                        View University
                      </span>

                      <ArrowRight
                        size={17}
                        className="text-zinc-400 transition-colors group-hover:text-[#A77B22]"
                      />
                    </div>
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
