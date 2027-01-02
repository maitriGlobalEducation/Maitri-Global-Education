import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import mongoose from "mongoose";

import ExploreInstitute from "@/models/ExploreInstitute";
import ExploreCourse from "@/models/ExploreCourse";
import { connectDB } from "@/lib/mongodb";
import BlogContent from "@/components/Blogs Page Components/BlogContent";

export const dynamic = "force-dynamic";

interface CoursePageProps {
  params: Promise<{
    slug: string;
    courseSlug: string;
  }>;
}

interface CourseData {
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

function formatSlug(slug: string) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function formatDuration(duration: CourseData["duration"]) {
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

async function getCoursePageData(slug: string, courseSlug: string) {
  await connectDB();

  const institute = await ExploreInstitute.findOne({
    slug,
    status: "published",
  })
    .select("name slug")
    .lean();

  if (!institute) return null;

  const course = await ExploreCourse.findOne({
    slug: courseSlug,
    "institute.instituteId": institute._id,
    status: "published",
  })
    .lean<CourseData>()
    .exec();

  if (!course) return null;

  return { institute, course };
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const { slug, courseSlug } = await params;

  const data = await getCoursePageData(slug, courseSlug);

  if (!data) {
    return {
      title: "Course Not Found | Explore",
    };
  }

  const { institute, course } = data;

  return {
    title: `${course.name} | ${institute.name}`,
    description: `Explore ${course.name} at ${institute.name}. Find course duration, campus availability, intakes, and more.`,
    openGraph: {
      title: `${course.name} | ${institute.name}`,
      description: `Explore ${course.name} at ${institute.name}.`,
    },
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { slug, courseSlug } = await params;

  const data = await getCoursePageData(slug, courseSlug);

  if (!data) {
    notFound();
  }

  const { institute, course } = data;

  return (
    <main data-navbar-theme="dark" className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#242124] px-5 py-30 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-white/50">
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

            <Link
              href={`/explore/${institute.slug}`}
              className="transition-colors hover:text-white"
            >
              {institute.name}
            </Link>

            <span>/</span>

            <span className="text-[#D4AF37]">{course.name}</span>
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
            Course Details
          </p>

          <h1 className="max-w-4xl text-3xl font-semibold sm:text-5xl">
            {course.name}
          </h1>

          <p className="mt-4 text-white/70">{institute.name}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white/90">
              {formatSlug(course.courseCategory.slug)}
            </span>

            <span className="rounded-full bg-white/10 px-4 py-2 text-sm text-white/90">
              {formatSlug(course.area.slug)}
            </span>

            <span className="rounded-full bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-[#242124]">
              {formatDuration(course.duration)}
            </span>
          </div>
        </div>
      </section>

      {/* Course information */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_340px] lg:gap-16">
        <div className="min-w-0">
          <section>
            <h2 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
              About This Course
            </h2>

            {hasRichContent(course.description) ? (
              <div className="mt-6">
                <BlogContent content={course.description!} />
              </div>
            ) : (
              <p className="mt-4 text-slate-500">
                Course information will be available soon.
              </p>
            )}
          </section>
        </div>

        {/* Course summary */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold text-slate-900">
            Course Information
          </h2>

          <div className="mt-6 space-y-5">
            <div>
              <p className="text-sm text-slate-500">Institution</p>
              <Link
                href={`/explore/${institute.slug}`}
                className="mt-1 inline-block font-semibold text-slate-900 transition-colors hover:text-[#B8962E]"
              >
                {institute.name}
              </Link>
            </div>

            <div>
              <p className="text-sm text-slate-500">Course Category</p>
              <p className="mt-1 font-semibold text-slate-900">
                {formatSlug(course.courseCategory.slug)}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Area</p>
              <p className="mt-1 font-semibold text-slate-900">
                {formatSlug(course.area.slug)}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-500">Duration</p>
              <p className="mt-1 font-semibold text-slate-900">
                {formatDuration(course.duration)}
              </p>
            </div>

            {course.durationFeatures && (
              <div>
                <p className="text-sm text-slate-500">Duration Details</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {course.durationFeatures}
                </p>
              </div>
            )}
          </div>

          {/* Campus offerings */}
          {course.campusOfferings?.length ? (
            <div className="mt-7 border-t border-slate-200 pt-6">
              <h3 className="font-semibold text-slate-900">
                Campus Availability
              </h3>

              <div className="mt-4 space-y-5">
                {course.campusOfferings.map((offering) => (
                  <div key={offering._id.toString()} className="space-y-3">
                    <p className="font-medium text-slate-800">
                      {formatSlug(offering.campus.slug)}
                    </p>

                    <div>
                      <p className="text-xs text-slate-500">Language</p>
                      <p className="mt-1 text-sm font-medium text-slate-800">
                        {offering.language}
                      </p>
                    </div>

                    {offering.intakes?.length > 0 && (
                      <div>
                        <p className="text-xs text-slate-500">
                          Available Intakes
                        </p>

                        <div className="mt-2 flex flex-wrap gap-2">
                          {offering.intakes.map((intake) => (
                            <span
                              key={intake}
                              className="rounded-full bg-white px-3 py-1.5 text-xs text-slate-700 ring-1 ring-slate-200"
                            >
                              {intake}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </aside>
      </div>
    </main>
  );
}
