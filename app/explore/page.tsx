import Link from "next/link";
import mongoose from "mongoose";

import { connectDB } from "@/lib/mongodb";
import ExploreInstitute from "@/models/ExploreInstitute";
import ExploreBrand from "@/models/ExploreBrand";
import ExploreCampus from "@/models/ExploreCampus";
import ExploreArea from "@/models/ExploreArea";

import InstituteListing from "./_components/InstituteListing";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{
    page?: string;
    search?: string;
    area?: string;
    brand?: string;
    campus?: string;
    featured?: string;
  }>;
};

const PAGE_SIZE = 20;

export default async function ExplorePage({ searchParams }: Props) {
  const query = await searchParams;

  await connectDB();

  const requestedPage = Math.max(1, Number(query.page) || 1);
  const search = query.search?.trim() || "";
  const area = query.area || "";
  const brand = query.brand || "";
  const campus = query.campus || "";
  const featured = query.featured === "true";

  const filter: Record<string, unknown> = {
    status: "published",
  };

  if (search) {
    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escaped, "i");

    filter.$or = [{ name: regex }, { shortDescription: regex }];
  }

  if (area && mongoose.isValidObjectId(area)) {
    filter["areas.areaId"] = new mongoose.Types.ObjectId(area);
  }

  if (brand && mongoose.isValidObjectId(brand)) {
    filter["brands.brandId"] = new mongoose.Types.ObjectId(brand);
  }

  if (campus && mongoose.isValidObjectId(campus)) {
    filter["campuses.campusId"] = new mongoose.Types.ObjectId(campus);
  }

  if (featured) {
    filter.featured = true;
  }

  // Get matching institute count and all globally available filter IDs.
  const [total, brandIds, campusIds, areaIds] = await Promise.all([
    ExploreInstitute.countDocuments(filter),

    ExploreInstitute.distinct("brands.brandId", {
      status: "published",
    }),

    ExploreInstitute.distinct("campuses.campusId", {
      status: "published",
    }),

    ExploreInstitute.distinct("areas.areaId", {
      status: "published",
    }),
  ]);

  const totalPages = Math.ceil(total / PAGE_SIZE);
  const safePage = Math.min(requestedPage, Math.max(1, totalPages));

  // Fetch institutes and global filter options.
  const [institutes, brands, campuses, areas] = await Promise.all([
    ExploreInstitute.find(filter)
      .select("name slug shortDescription banner.url logo.url featured")
      .sort({ sortOrder: 1, name: 1 })
      .skip((safePage - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE)
      .lean(),

    ExploreBrand.find({ _id: { $in: brandIds } })
      .select("name")
      .sort({ name: 1 })
      .lean(),

    ExploreCampus.find({ _id: { $in: campusIds } })
      .select("name")
      .sort({ name: 1 })
      .lean(),

    ExploreArea.find({ _id: { $in: areaIds } })
      .select("name slug")
      .sort({ name: 1 })
      .lean(),
  ]);

  const initialInstitutes = institutes.map((institute) => ({
    _id: String(institute._id),
    name: institute.name,
    slug: institute.slug,
    shortDescription: institute.shortDescription || "",
    banner: institute.banner,
    logo: institute.logo,
    featured: institute.featured,
  }));

  const initialFilters = {
    brands: brands.map((item) => ({
      _id: String(item._id),
      name: item.name,
    })),

    campuses: campuses.map((item) => ({
      _id: String(item._id),
      name: item.name,
    })),

    areas: areas.map((item) => ({
      _id: String(item._id),
      name: item.name,
      slug: item.slug,
    })),
  };

  const initialPagination = {
    page: safePage,
    limit: PAGE_SIZE,
    total,
    totalPages,
    hasNextPage: safePage < totalPages,
    hasPreviousPage: safePage > 1,
  };

  return (
    <main data-navbar-theme="dark" className="min-h-screen bg-white">
      <section className="bg-[#242124] px-5 py-30 text-white sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center gap-2 text-sm text-white/50">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>

            <span>/</span>
            <span className="text-[#D4AF37]">Explore</span>
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
            Discover Your Future
          </p>

          <h1 className="text-3xl font-semibold sm:text-5xl">
            Explore Institutions
          </h1>

          <p className="mt-4 max-w-2xl text-white/70">
            Discover universities and educational institutions from around the
            world.
          </p>
        </div>
      </section>

      <section
        id="institute-listing"
        className="mx-auto max-w-7xl px-5 py-12 sm:px-8"
      >
        <InstituteListing
          initialInstitutes={initialInstitutes}
          initialFilters={initialFilters}
          initialPagination={initialPagination}
          initialSearch={search}
          initialArea={area}
          initialBrand={brand}
          initialCampus={campus}
          initialFeatured={featured}
        />
      </section>
    </main>
  );
}
