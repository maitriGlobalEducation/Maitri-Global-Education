import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/cache-tags";

export async function POST(request: NextRequest) {
  const secret = process.env.REVALIDATION_SECRET;

  if (!secret || request.headers.get("x-revalidation-secret") !== secret) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }

  revalidateTag("public-homepage", { expire: 0 });
  revalidateTag("public-homepage-universities", { expire: 0 });
  revalidateTag("public-testimonials", { expire: 0 });
  revalidateTag("public-scholarships", { expire: 0 });
  revalidateTag("public-homepage-events", { expire: 0 });
  revalidateTag("explore-areas", { expire: 0 });

  // Blog cache
  revalidateTag(CACHE_TAGS.BLOGS, { expire: 0 });

  return NextResponse.json({ success: true });
}
