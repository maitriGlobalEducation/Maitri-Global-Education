"use client";

import { useEffect, useState } from "react";

import Navbar from "./Navbar";
import type { ExploreAreaItem } from "@/services/areas.service";

export default function NavbarWrapper() {
  const [exploreAreas, setExploreAreas] = useState<ExploreAreaItem[]>([]);

  useEffect(() => {
    let active = true;

    async function fetchExploreAreas() {
      try {
        const response = await fetch("/api/explore-areas", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch explore areas");
        }

        const data: ExploreAreaItem[] = await response.json();

        if (active) {
          setExploreAreas(data);
        }
      } catch (error) {
        console.error("Navbar explore areas error:", error);
      }
    }

    fetchExploreAreas();

    return () => {
      active = false;
    };
  }, []);

  return <Navbar exploreAreas={exploreAreas} />;
}
