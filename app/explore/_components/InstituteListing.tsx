"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  X,
  Building2,
  LoaderCircle,
  Star,
} from "lucide-react";

type FilterOption = {
  _id: string;
  name: string;
};

type Filters = {
  brands: FilterOption[];
  campuses: FilterOption[];
  areas: (FilterOption & { slug: string })[];
};

type Institute = {
  _id: string;
  name: string;
  slug: string;
  shortDescription?: string;
  banner?: { url?: string };
  logo?: { url?: string };
  featured?: boolean;
};

type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

type Props = {
  initialInstitutes: Institute[];
  initialFilters: Filters;
  initialPagination: Pagination;
  initialSearch: string;
  initialArea: string;
  initialBrand: string;
  initialCampus: string;
  initialFeatured: boolean;
};

export default function InstituteListing({
  initialInstitutes,
  initialFilters,
  initialPagination,
  initialSearch,
  initialArea,
  initialBrand,
  initialCampus,
  initialFeatured,
}: Props) {
  const router = useRouter();
  const pathname = usePathname();

  const [retryCount, setRetryCount] = useState(0);

  const [institutes, setInstitutes] = useState(initialInstitutes);
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [pagination, setPagination] = useState(initialPagination);

  const [search, setSearch] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch);

  const [area, setArea] = useState(initialArea);
  const [brand, setBrand] = useState(initialBrand);
  const [campus, setCampus] = useState(initialCampus);
  const [featured, setFeatured] = useState(initialFeatured);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [page, setPage] = useState(initialPagination.page);

  const initialRequest = useRef(true);
  const requestId = useRef(0);

  // Debounce search input.
  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 400);

    return () => clearTimeout(timeout);
  }, [search]);

  // Reset pagination when any filter changes.
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, area, brand, campus, featured]);

  // Keep URL query parameters synchronized.
  const updateUrl = useCallback(
    (
      nextPage: number,
      nextSearch: string,
      nextArea: string,
      nextBrand: string,
      nextCampus: string,
      nextFeatured: boolean,
    ) => {
      const params = new URLSearchParams();

      if (nextPage > 1) params.set("page", String(nextPage));
      if (nextSearch) params.set("search", nextSearch);
      if (nextArea) params.set("area", nextArea);
      if (nextBrand) params.set("brand", nextBrand);
      if (nextCampus) params.set("campus", nextCampus);
      if (nextFeatured) params.set("featured", "true");

      const query = params.toString();

      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router],
  );

  // Fetch paginated results from the server.
  useEffect(() => {
    if (initialRequest.current) {
      initialRequest.current = false;
      return;
    }

    const controller = new AbortController();
    const currentRequest = ++requestId.current;

    const fetchInstitutes = async () => {
      setLoading(true);
      setError("");

      const params = new URLSearchParams({
        page: String(page),
      });

      if (debouncedSearch) params.set("search", debouncedSearch);
      if (area) params.set("area", area);
      if (brand) params.set("brand", brand);
      if (campus) params.set("campus", campus);
      if (featured) params.set("featured", "true");

      updateUrl(page, debouncedSearch, area, brand, campus, featured);

      try {
        const response = await fetch(
          `/api/explore/institutes?${params.toString()}`,
          {
            signal: controller.signal,
            cache: "no-store",
          },
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load institutes.");
        }

        if (currentRequest !== requestId.current) return;

        setInstitutes(result.institutes);
        setFilters(result.filters);
        setPagination(result.pagination);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        if (currentRequest === requestId.current) {
          setError(
            err instanceof Error ? err.message : "Something went wrong.",
          );
        }
      } finally {
        if (currentRequest === requestId.current) {
          setLoading(false);
        }
      }
    };

    fetchInstitutes();

    return () => controller.abort();
  }, [
    page,
    debouncedSearch,
    area,
    brand,
    campus,
    featured,
    updateUrl,
    retryCount,
  ]);

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setArea("");
    setBrand("");
    setCampus("");
    setFeatured(false);
    setPage(1);
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    area !== "" ||
    brand !== "" ||
    campus !== "" ||
    featured;

  return (
    <div id="institute-listing">
      {/* Search and filters */}

      <div className="mb-10 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <div className="p-5 sm:p-6">
          {/* Header */}
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-zinc-900">
                Find your institution
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                Search and narrow down your options.
              </p>
            </div>

            <div className="hidden size-10 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#B38B25] sm:flex">
              <SlidersHorizontal size={19} />
            </div>
          </div>

          {/* Search and filters */}
          <div className="grid gap-4 lg:grid-cols-[1.3fr_2fr]">
            {/* Search */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Search
              </label>

              <div className="group relative">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors group-focus-within:text-[#B38B25]"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search universities..."
                  className=" h-12 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-12 pr-11 text-sm text-zinc-800 outline-none transition-all placeholder:text-zinc-400 hover:border-zinc-300 focus:border-[#D4AF37] focus:bg-white focus:ring-4 focus:ring-[#D4AF37]/10"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-800"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            {/* Filters */}
            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Refine your search
              </label>

              <div className="grid gap-3 sm:grid-cols-3">
                <select
                  value={area}
                  onChange={(event) => setArea(event.target.value)}
                  className="h-12 min-w-0 w-full cursor-pointer rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-700 outline-none transition-all hover:border-zinc-300 focus:border-[#D4AF37] focus:bg-white focus:ring-4 focus:ring-[#D4AF37]/10"
                >
                  <option value="">All Areas</option>
                  {filters.areas.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name}
                    </option>
                  ))}
                </select>

                <select
                  value={brand}
                  onChange={(event) => setBrand(event.target.value)}
                  className="h-12 min-w-0 w-full cursor-pointer rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-700 outline-none transition-all hover:border-zinc-300 focus:border-[#D4AF37] focus:bg-white focus:ring-4 focus:ring-[#D4AF37]/10"
                >
                  <option value="">All Brands</option>
                  {filters.brands.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name}
                    </option>
                  ))}
                </select>

                <select
                  value={campus}
                  onChange={(event) => setCampus(event.target.value)}
                  className="h-12 min-w-0 w-full cursor-pointer rounded-xl border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-700 outline-none transition-all hover:border-zinc-300 focus:border-[#D4AF37] focus:bg-white focus:ring-4 focus:ring-[#D4AF37]/10"
                >
                  <option value="">All Campuses</option>
                  {filters.campuses.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Bottom controls */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-100 pt-4">
            <label className="group flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={featured}
                onChange={(event) => setFeatured(event.target.checked)}
                className="size-4 cursor-pointer rounded border-zinc-300 accent-[#D4AF37] focus:ring-[#D4AF37]"
              />

              <span className="flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors group-hover:text-zinc-900">
                <Star size={15} className="text-[#D4AF37]" />
                Featured universities
              </span>
            </label>

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X size={15} />
                Clear all filters
              </button>
            ) : (
              <span className="text-xs text-zinc-400">
                Browse all available institutions
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Results heading */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900">Universities</h2>

          <p className="mt-1 text-sm text-zinc-500">
            {loading
              ? "Updating results..."
              : `${pagination.total} universities found`}
          </p>
        </div>

        <span className="text-sm text-zinc-400">
          Page {pagination.page} of {Math.max(1, pagination.totalPages)}
        </span>
      </div>

      {/* Loading state */}
      {loading && (
        <div className="mb-5 flex items-center gap-2 text-sm text-zinc-500">
          <LoaderCircle size={17} className="animate-spin" />
          Fetching universities...
        </div>
      )}

      {/* Results */}
      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
          <p className="text-sm text-red-600">{error}</p>

          <button
            type="button"
            onClick={() => setRetryCount((previous) => previous + 1)}
            className="mt-3 cursor-pointer text-sm font-semibold text-red-700 underline"
          >
            Try again
          </button>
        </div>
      ) : institutes.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 px-6 py-16 text-center">
          <Building2 size={35} className="mx-auto mb-4 text-zinc-300" />

          <h3 className="text-lg font-semibold text-zinc-800">
            No universities found
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            Try changing your search or filters.
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 cursor-pointer rounded-full bg-[#242124] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-700"
            >
              Clear all filters
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Institute cards */}
          <div className="relative">
            {loading && <div className="absolute inset-0 z-10 bg-white/40" />}

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {institutes.map((institute) => {
                const image = institute.banner?.url || institute.logo?.url;

                return (
                  <Link
                    key={institute._id}
                    href={`/explore/${institute.slug}`}
                    className="group overflow-hidden rounded-xl border border-zinc-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:shadow-lg"
                  >
                    <div className="relative flex h-48 items-center justify-center overflow-hidden bg-zinc-50">
                      {image ? (
                        <Image
                          src={image}
                          alt={institute.name}
                          fill
                          className={`transition duration-500 group-hover:scale-105 ${
                            institute.banner?.url
                              ? "object-cover"
                              : "object-contain p-8"
                          }`}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                        />
                      ) : (
                        <div className="flex size-full flex-col items-center justify-center gap-2 text-zinc-300">
                          <Building2 size={35} />
                          <span className="text-xs">No image available</span>
                        </div>
                      )}

                      {institute.featured && (
                        <span className="absolute left-3 top-3 rounded-full bg-[#D4AF37] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="p-5">
                      <h3 className="line-clamp-2 min-h-12 text-base font-semibold text-zinc-900 transition-colors group-hover:text-[#B38B25]">
                        {institute.name}
                      </h3>

                      {institute.shortDescription && (
                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-500">
                          {institute.shortDescription}
                        </p>
                      )}

                      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3">
                        <span className="text-xs font-medium text-zinc-400">
                          Explore university
                        </span>

                        <ChevronRight
                          size={17}
                          className="text-[#D4AF37] transition-transform group-hover:translate-x-1"
                        />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                disabled={!pagination.hasPreviousPage || loading}
                onClick={() => {
                  setPage((current) => Math.max(1, current - 1));

                  document
                    .getElementById("institute-listing")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft size={18} />
              </button>

              {Array.from(
                { length: pagination.totalPages },
                (_, index) => index + 1,
              )
                .filter(
                  (number) =>
                    number === 1 ||
                    number === pagination.totalPages ||
                    Math.abs(number - pagination.page) <= 1,
                )
                .map((number, index, visiblePages) => {
                  const previous = visiblePages[index - 1];

                  return (
                    <span key={number} className="contents">
                      {previous && number - previous > 1 && (
                        <span className="px-1 text-zinc-400">...</span>
                      )}

                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => setPage(number)}
                        className={`size-10 cursor-pointer rounded-lg border text-sm font-medium transition disabled:cursor-not-allowed ${
                          pagination.page === number
                            ? "border-[#D4AF37] bg-[#D4AF37] text-white"
                            : "border-zinc-200 text-zinc-600 hover:border-[#D4AF37]"
                        }`}
                      >
                        {number}
                      </button>
                    </span>
                  );
                })}

              <button
                type="button"
                disabled={!pagination.hasNextPage || loading}
                onClick={() => {
                  setPage((current) => current + 1);

                  document
                    .getElementById("institute-listing")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition hover:border-[#D4AF37] disabled:cursor-not-allowed disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}

          <p className="mt-4 text-center text-xs text-zinc-400">
            Showing {(pagination.page - 1) * pagination.limit + 1}–
            {Math.min(pagination.page * pagination.limit, pagination.total)} of{" "}
            {pagination.total} universities
          </p>
        </>
      )}
    </div>
  );
}
