"use client";

import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import DiscoverSidebar from "@/components/discover/DiscoverSidebar";
import GatheringCard from "@/components/discover/GatheringCard";
import {
  GATHERING_COUNTRIES,
  GATHERING_TYPES,
  filterGatherings,
  groupGatherings,
  sortGatherings,
  typeCounts,
  type Gathering,
  type GatheringCountryId,
  type GatheringTypeId,
} from "@/lib/gatherings";

const PREVIEW_SIZE = 5;

export default function DiscoverView({
  gatherings,
}: {
  gatherings: Gathering[];
}) {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState<GatheringCountryId>(GATHERING_COUNTRIES[0].id);
  const [selectedTypes, setSelectedTypes] = useState<GatheringTypeId[]>(
    GATHERING_TYPES.map((type) => type.id)
  );
  const [sort, setSort] = useState<"date" | "distance">("date");
  const [showAll, setShowAll] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const counts = useMemo(
    () => typeCounts(gatherings.filter((item) => (item.country || "UK") === country)),
    [gatherings, country]
  );

  const filtered = useMemo(() => {
    const next = sortGatherings(
      filterGatherings(gatherings, {
        query,
        tab: "all",
        types: selectedTypes,
        distance: "nationwide",
        country,
      }),
      sort
    );
    return next;
  }, [gatherings, query, selectedTypes, country, sort]);

  const visibleItems = showAll ? filtered : filtered.slice(0, PREVIEW_SIZE);
  const groups = groupGatherings(visibleItems);
  const canLoadMore = !showAll && filtered.length > PREVIEW_SIZE;

  function toggleType(id: GatheringTypeId) {
    setShowAll(false);
    setSelectedTypes((current) => {
      if (current.includes(id)) {
        const next = current.filter((type) => type !== id);
        return next.length === 0 ? current : next;
      }
      return [...current, id];
    });
  }

  const sidebar = (
    <DiscoverSidebar
      country={country}
      onCountryChange={(value) => {
        setCountry(value);
        setShowAll(false);
      }}
      selectedTypes={selectedTypes}
      onToggleType={toggleType}
      counts={counts}
    />
  );

  return (
    <div className="bg-[#f2eee3] text-[#141210]">
      <div className="px-[clamp(1.25rem,8vw,7.5rem)] pb-16 pt-8 sm:pt-10">
        <p className="flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#89443d]">
          <span className="h-px w-3.5 bg-[#89443d]" />
          This season
        </p>
        <h1 className="mt-2 font-[family-name:var(--font-poster)] text-[clamp(4.75rem,10.2vw,8.75rem)] uppercase leading-[0.78] tracking-[0.01em] text-[#141210]">
          Discover
        </h1>

        <div className="mt-10 grid items-start gap-x-10 lg:mt-12 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <aside className="sticky top-[var(--topbar-height,4.25rem)] hidden max-h-[calc(100dvh-var(--topbar-height,4.25rem))] overflow-y-auto overscroll-contain lg:block">
            {sidebar}
          </aside>

          <section className="min-w-0">
            <div className="discover-search">
              <label>
                <Search strokeWidth={1.6} />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setShowAll(false);
                  }}
                  placeholder="Search"
                  aria-label="Search gatherings"
                />
              </label>
              <button
                type="button"
                className="discover-filters-button"
                onClick={() => setFiltersOpen(true)}
                aria-label="Open filters"
              >
                <SlidersHorizontal />
              </button>
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-4">
              <p className="text-[0.82rem] text-[#807c71]">
                {filtered.length} upcoming gathering
                {filtered.length === 1 ? "" : "s"} in the {country},{" "}
                {sort === "date" ? "soonest" : "nearest"} first
              </p>
              <label className="inline-flex shrink-0 items-center gap-1 text-[0.82rem] text-[#807c71]">
                <span>Sort by</span>
                <select
                  value={sort}
                  onChange={(e) =>
                    setSort(e.target.value === "distance" ? "distance" : "date")
                  }
                  className="cursor-pointer appearance-none bg-transparent font-medium text-[#1a1814] outline-none"
                >
                  <option value="date">Date</option>
                  <option value="distance">Distance</option>
                </select>
                <ChevronDown className="h-3 w-3 text-[#1a1814]" />
              </label>
            </div>

            {gatherings.length === 0 ? (
              <p className="mt-14 text-[0.92rem] text-[#8d887f]">
                No gatherings yet.
              </p>
            ) : groups.length === 0 ? (
              <p className="mt-14 text-[0.92rem] text-[#8d887f]">
                No gatherings match these filters.
              </p>
            ) : (
              groups.map((group) => (
                <section key={group.label} className="mt-7">
                  <p className="flex items-center gap-3">
                    <span className="border border-[#16140e] px-1.5 py-[0.2rem] text-[0.62rem] font-bold uppercase leading-none tracking-[0.12em] text-[#141210]">
                      {group.label}
                    </span>
                    <span className="h-px flex-1 bg-[#16140e]" />
                  </p>
                  <div className="mt-2">
                    {group.items.map((gathering) => (
                      <GatheringCard key={gathering.id} gathering={gathering} />
                    ))}
                  </div>
                </section>
              ))
            )}

            <div className="flex flex-col items-center pt-10">
              {canLoadMore ? (
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="border border-[#16140e] px-7 py-3.5 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-[#141210] transition-colors hover:bg-[#16140e] hover:text-[#f2eee3]"
                >
                  Load more gatherings
                </button>
              ) : null}
              <p
                className={`text-center text-[0.95rem] text-[#8a8680]${canLoadMore ? " mt-7" : ""}`}
              >
                Looking for a gathering that&apos;s already happened?{" "}
                <Link
                  href="/journal/archive"
                  className="text-[#141210] underline decoration-[#8b3d32] decoration-2 underline-offset-[5px] transition-colors hover:text-[#8b3d32]"
                >
                  Browse the archive
                </Link>
              </p>
            </div>
          </section>
        </div>

        {filtersOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-black/25"
              aria-label="Close filters"
              onClick={() => setFiltersOpen(false)}
            />
            <aside className="absolute inset-y-0 left-0 h-full w-[min(20rem,88vw)] overflow-y-auto overscroll-contain bg-[#f2eee3] px-6 shadow-xl">
              <div className="flex justify-end pt-5">
                <button
                  type="button"
                  onClick={() => setFiltersOpen(false)}
                  className="text-[#141210]"
                  aria-label="Close filters"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {sidebar}
            </aside>
          </div>
        ) : null}
      </div>
    </div>
  );
}
