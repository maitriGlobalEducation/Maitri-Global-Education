import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import ExploreArea from "@/models/ExploreArea";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();

    const areas = await ExploreArea.find({})
      .select("name slug image.url")
      .sort({ name: 1 })
      .lean();

    const formattedAreas = areas.map((area) => ({
      _id: String(area._id),
      name: area.name,
      slug: area.slug,
      image: area.image?.url ?? "",
    }));

    return NextResponse.json(formattedAreas);
  } catch (error) {
    console.error("Failed to fetch explore areas:", error);

    return NextResponse.json(
      { message: "Failed to fetch explore areas" },
      { status: 500 },
    );
  }
}
