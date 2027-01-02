import { Metadata } from "next";
import { notFound } from "next/navigation";
import mongoose from "mongoose";

import ExploreInstitute from "@/models/ExploreInstitute";
import ExploreCourse from "@/models/ExploreCourse";
import { connectDB } from "@/lib/mongodb";
import BlogContent from "@/components/Blogs Page Components/BlogContent";
import Link from "next/link";

export const dynamic = "force-dynamic";

interface AreaReference {
  areaId: mongoose.Types.ObjectId;
  slug: string;
}

interface BrandReference {
  brandId: mongoose.Types.ObjectId;
  slug: string;
}

interface CampusReference {
  campusId: mongoose.Types.ObjectId;
  slug: string;
}

interface InstitutePageData {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  shortDescription?: string;
  logo?: {
    url?: string;
    publicId?: string;
  } | null;
  banner?: {
    url?: string;
    publicId?: string;
  } | null;
  overview?: string;
  content?: Record<string, unknown>;

  areas?: AreaReference[];
  brands?: BrandReference[];
  campuses?: CampusReference[];

  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
  focusKeyword?: string;
  status: string;
}
interface CoursePageData {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  courseCategory: {
    categoryId: mongoose.Types.ObjectId;
    slug: string;
  };
  area: {
    areaId: mongoose.Types.ObjectId;
    slug: string;
  };
  institute: {
    instituteId: mongoose.Types.ObjectId;
    slug: string;
  };
  duration: {
    value: number;
    unit: "days" | "weeks" | "months" | "years";
  };
  durationFeatures?: string;
  campusOfferings?: {
    _id: mongoose.Types.ObjectId;
    campus: {
      campusId: mongoose.Types.ObjectId;
      slug: string;
    };
    intakes: string[];
    language: string;
  }[];
  description?: Record<string, unknown>;
}

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function getInstitute(slug: string) {
  await connectDB();

  const institute = await ExploreInstitute.findOne({
    slug,
    status: "published",
  })
    .lean<InstitutePageData>()
    .exec();

  return institute;
}

async function getCourses(instituteId: mongoose.Types.ObjectId) {
  await connectDB();

  const courses = await ExploreCourse.find({
    "institute.instituteId": instituteId,
    status: "published",
  })
    .sort({ sortOrder: 1, name: 1 })
    .lean<CoursePageData[]>()
    .exec();

  return courses;
}

function formatSlug(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatDuration(duration: CoursePageData["duration"]) {
  const { value, unit } = duration;

  return `${value} ${unit.slice(0, -1)}${value > 1 ? "s" : ""}`;
}

function hasRichContent(content?: Record<string, unknown>) {
  if (!content) return false;

  const nodes = content.content;

  if (!Array.isArray(nodes)) return false;

  return nodes.some((node) => {
    if (!node || typeof node !== "object") return false;

    const item = node as {
      type?: string;
      text?: string;
      content?: { text?: string }[];
    };

    if (item.type !== "paragraph") return true;
    if (item.text?.trim()) return true;

    return Boolean(item.content?.some((child) => child.text?.trim()));
  });
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const institute = await getInstitute(slug);

  if (!institute) {
    return {
      title: "University Not Found | Explore",
    };
  }

  const title = institute.metaTitle?.trim() || `${institute.name} | Explore`;

  const description =
    institute.metaDescription?.trim() ||
    institute.shortDescription ||
    institute.overview ||
    `Explore courses and information about ${institute.name}.`;

  return {
    title,
    description,
    keywords: institute.metaKeywords?.length
      ? institute.metaKeywords
      : undefined,
    openGraph: {
      title,
      description,
      images: institute.banner?.url
        ? [{ url: institute.banner.url }]
        : institute.logo?.url
          ? [{ url: institute.logo.url }]
          : undefined,
    },
  };
}

export default async function InstitutePage({ params }: PageProps) {
  const { slug } = await params;

  const institute = await getInstitute(slug);

  if (!institute) {
    notFound();
  }

  const courses = await getCourses(institute._id);

  const areas = institute.areas || [];
  const brands = institute.brands || [];
  const campuses = institute.campuses || [];

  return (
    <main data-navbar-theme="dark" className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#242124] px-5 py-30 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center gap-2 text-sm text-white/50">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>

            <span>/</span>

            <Link
              href="/explore"
              className="transition-colors hover:text-white"
            >
              Explore
            </Link>

            <span>/</span>

            <span className="text-[#D4AF37]">{institute.name}</span>
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
            Discover Your Future
          </p>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            {institute.logo?.url && (
              <div className="flex size-24 shrink-0 items-center justify-center rounded-xl bg-white p-3 sm:size-28">
                <img
                  src={institute.logo.url}
                  alt={`${institute.name} logo`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            )}

            <div>
              <h1 className="text-3xl font-semibold sm:text-5xl">
                {institute.name}
              </h1>

              {institute.shortDescription && (
                <p className="mt-4 max-w-2xl text-white/70">
                  {institute.shortDescription}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_320px] lg:gap-16">
        <div className="min-w-0">
          {/* About */}
          {(institute.overview || hasRichContent(institute.content)) && (
            <section>
              <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                About {institute.name}
              </h2>

              {institute.overview && (
                <p className="mt-6 whitespace-pre-line text-base leading-8 text-slate-600">
                  {institute.overview}
                </p>
              )}

              {hasRichContent(institute.content) && (
                <div className="mt-6">
                  <BlogContent content={institute.content!} />
                </div>
              )}
            </section>
          )}

          {/* Courses */}
          <section className="mt-16">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-amber-600">
                  Study options
                </p>

                <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                  Courses at {institute.name}
                </h2>
              </div>

              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                {courses.length} {courses.length === 1 ? "Course" : "Courses"}
              </span>
            </div>

            {courses.length > 0 ? (
              <div className="mt-8 space-y-6">
                {courses.map((course) => (
                  <Link
                    key={course._id.toString()}
                    href={`/explore/${institute.slug}/${course.slug}`}
                    className="group block rounded-2xl border border-slate-200 p-6 transition-all hover:border-[#D4AF37] hover:shadow-md sm:p-7"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                          {formatSlug(course.courseCategory.slug)}
                        </span>

                        <h3 className="mt-3 text-xl font-semibold text-slate-900 transition-colors group-hover:text-[#B8962E]">
                          {course.name}
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                          {formatSlug(course.area.slug)}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center justify-between gap-5 sm:justify-end">
                        <div>
                          <p className="text-xs text-slate-500">Duration</p>
                          <p className="mt-1 font-semibold text-slate-800">
                            {formatDuration(course.duration)}
                          </p>
                        </div>

                        <span className="flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all group-hover:bg-[#D4AF37] group-hover:text-white">
                          <span aria-hidden="true">→</span>
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center">
                <h3 className="text-lg font-semibold text-slate-800">
                  No courses available
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                  There are currently no published courses listed for this
                  institution.
                </p>
              </div>
            )}
          </section>
        </div>

        {/* Institute information sidebar */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-bold text-slate-900">
            Institution Information
          </h2>

          {areas.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-slate-700">Areas</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {areas.map((area) => (
                  <span
                    key={area.areaId.toString()}
                    className="rounded-full bg-white px-3 py-2 text-sm text-slate-600 ring-1 ring-slate-200"
                  >
                    {formatSlug(area.slug)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {brands.length > 0 && (
            <div className="mt-6 border-t border-slate-200 pt-6">
              <h3 className="text-sm font-semibold text-slate-700">Brands</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {brands.map((brand) => (
                  <span
                    key={brand.brandId.toString()}
                    className="rounded-full bg-white px-3 py-2 text-sm text-slate-600 ring-1 ring-slate-200"
                  >
                    {formatSlug(brand.slug)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {campuses.length > 0 && (
            <div className="mt-6 border-t border-slate-200 pt-6">
              <h3 className="text-sm font-semibold text-slate-700">Campuses</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {campuses.map((campus) => (
                  <span
                    key={campus.campusId.toString()}
                    className="rounded-full bg-white px-3 py-2 text-sm text-slate-600 ring-1 ring-slate-200"
                  >
                    {formatSlug(campus.slug)}
                  </span>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
