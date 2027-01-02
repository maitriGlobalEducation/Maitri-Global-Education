"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type CareerArea = {
  name: string;
  slug: string;
};

export default function FooterCareerAreas() {
  const [areas, setAreas] = useState<CareerArea[]>([]);

  useEffect(() => {
    let active = true;

    async function fetchAreas() {
      try {
        const response = await fetch("/api/explore-areas");

        if (!response.ok) {
          throw new Error("Failed to fetch career areas");
        }

        const data: CareerArea[] = await response.json();

        if (active) {
          setAreas(data);
        }
      } catch (error) {
        console.error("Footer career areas error:", error);
      }
    }

    fetchAreas();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mt-10 lg:mt-0">
      <h3 className="text-base font-bold text-white">Career Areas</h3>

      <div className="mt-2 h-1 w-7 rounded-full bg-linear-to-r from-[#8A6420] via-[#FFF0A3] to-[#A77B22]" />

      <ul className="mt-5 space-y-3">
        {areas.map((area) => (
          <li key={area.slug}>
            <Link
              href={`/areas/${area.slug}`}
              className="
                text-sm leading-5 text-[#d0cbd0]
                transition-colors
                hover:text-[#d8a03f]
              "
            >
              {area.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
