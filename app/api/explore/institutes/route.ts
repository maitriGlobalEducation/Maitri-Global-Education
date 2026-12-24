import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

import { connectDB } from "@/lib/mongodb";
import ExploreInstitute from "@/models/ExploreInstitute";
import ExploreCampus from "@/models/ExploreCampus";
import ExploreBrand from "@/models/ExploreBrand";
import ExploreArea from "@/models/ExploreArea";

const PAGE_SIZE = 20;

const escapeRegex = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;

    const requestedPage = Math.max(1, Number(searchParams.get("page")) || 1);

    const search = searchParams.get("search")?.trim() || "";
    const areaId = searchParams.get("area") || "";
    const brandId = searchParams.get("brand") || "";
    const campusId = searchParams.get("campus") || "";
    const featured = searchParams.get("featured") === "true";

    // Base filter: all published institutes.
    const filter: Record<string, unknown> = {
      status: "published",
    };

    // Search by institute name or description.
    if (search) {
      const regex = new RegExp(escapeRegex(search), "i");

      filter.$or = [{ name: regex }, { shortDescription: regex }];
    }

    // Area filter
    if (areaId && mongoose.isValidObjectId(areaId)) {
      filter["areas.areaId"] = new mongoose.Types.ObjectId(areaId);
    }

    // Brand filter.
    if (brandId && mongoose.isValidObjectId(brandId)) {
      filter["brands.brandId"] = new mongoose.Types.ObjectId(brandId);
    }

    // Campus filter.
    if (campusId && mongoose.isValidObjectId(campusId)) {
      filter["campuses.campusId"] = new mongoose.Types.ObjectId(campusId);
    }

    // Featured filter.
    if (featured) {
      filter.featured = true;
    }

    // Fetch total count and globally available filter options.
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

    const page = Math.min(requestedPage, Math.max(1, totalPages));

    const skip = (page - 1) * PAGE_SIZE;

    // Fetch institutes and filter options.
    const [institutes, brands, campuses, areas] = await Promise.all([
      ExploreInstitute.find(filter)
        .select("name slug shortDescription banner.url logo.url featured")
        .sort({ sortOrder: 1, name: 1 })
        .skip(skip)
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

    return NextResponse.json({
      success: true,

      institutes: institutes.map((institute) => ({
        _id: String(institute._id),
        name: institute.name,
        slug: institute.slug,
        shortDescription: institute.shortDescription || "",
        banner: institute.banner,
        logo: institute.logo,
        featured: institute.featured,
      })),

      filters: {
        brands: brands.map((brand) => ({
          _id: String(brand._id),
          name: brand.name,
        })),

        campuses: campuses.map((campus) => ({
          _id: String(campus._id),
          name: campus.name,
        })),

        areas: areas.map((area) => ({
          _id: String(area._id),
          name: area.name,
          slug: area.slug,
        })),
      },

      pagination: {
        page,
        limit: PAGE_SIZE,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    });
  } catch (error) {
    console.error("Explore institutes API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch institutes",
      },
      { status: 500 },
    );
  }
}
