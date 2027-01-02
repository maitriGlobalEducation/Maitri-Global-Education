import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";
import ExploreArea from "@/models/ExploreArea";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await connectDB();

    const areas = await ExploreArea.find({})
      .select("name slug")
      .sort({ name: 1 })
      .lean();

    return NextResponse.json(
      areas.map((area) => ({
        name: area.name,
        slug: area.slug,
      })),
    );
  } catch (error) {
    console.error("Failed to fetch footer career areas:", error);

    return NextResponse.json(
      { message: "Failed to fetch career areas" },
      { status: 500 },
    );
  }
}
