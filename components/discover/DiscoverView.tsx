"use client";

import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import DiscoverSidebar from "@/components/discover/DiscoverSidebar";
import GatheringCard from "@/components/discover/GatheringCard";
import {
  GATHERING_COUNTRIES,
  GATHERING_TABS,
  GATHERING_TYPES,
  filterGatherings,
  groupGatherings,
  sortGatherings,
  typeCounts,
  type Gathering,
  type GatheringCountryId,
  type GatheringTabId,
  type GatheringTypeId,
} from "@/lib/gatherings";

const PAGE_SIZE = 12;

export default function DiscoverView({
  gatherings,
}: {
  gatherings: Gathering[];
}) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<GatheringTabId>("all");
  const [country, setCountry] = useState<GatheringCountryId>(GATHERING_COUNTRIES[0].id);
  const [selectedTypes, setSelectedTypes] = useState<GatheringTypeId[]>(
    GATHERING_TYPES.map((type) => type.id)
  );
  const [sort, setSort] = useState<"date" | "distance">("date");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const counts = useMemo(
    () => typeCounts(gatherings.filter((item) => (item.country || "UK") === country)),
    [gatherings, country]
  );

  const filtered = useMemo(() => {
    const next = sortGatherings(
      filterGatherings(gatherings, {
        query,
        tab,
        types: selectedTypes,
        distance: "nationwide",
        country,
      }),
      sort
    );
    return next;
  }, [gatherings, query, tab, selectedTypes, country, sort]);

  const visibleItems = filtered.slice(0, visible);
  const groups = groupGatherings(visibleItems);
  const canLoadMore = visible < filtered.length;

  function toggleType(id: GatheringTypeId) {
    setVisible(PAGE_SIZE);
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
        setVisible(PAGE_SIZE);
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

        <div className="mt-10 lg:mt-12 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:items-end lg:gap-x-10">
          <div className="flex items-end gap-3 border-b border-[#16140e] pb-2 lg:col-start-2">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#16140e] lg:hidden"
              aria-label="Open filters"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>
            <label className="flex min-w-0 flex-1 items-center gap-2.5">
              <Search
                className="h-[1.05rem] w-[1.05rem] shrink-0 text-[#7a766c]"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
                placeholder="Search"
                className="w-full border-0 bg-transparent text-[0.95rem] font-bold uppercase tracking-[0.14em] text-[#141210] outline-none placeholder:text-[#7a766c]"
              />
            </label>
          </div>
        </div>

        <div className="mt-6 grid items-start gap-x-10 lg:grid-cols-[13rem_minmax(0,1fr)]">
          <aside className="sticky top-[var(--topbar-height,4.25rem)] hidden max-h-[calc(100dvh-var(--topbar-height,4.25rem))] overflow-y-auto overscroll-contain lg:block">
            {sidebar}
          </aside>

          <section className="min-w-0">
            <div className="flex gap-x-7 gap-y-2 overflow-x-auto">
              {GATHERING_TABS.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTab(item.id);
                      setVisible(PAGE_SIZE);
                    }}
                    className={`shrink-0 pb-1.5 text-[0.68rem] font-medium uppercase tracking-[0.12em] ${
                      active
                        ? "border-b-2 border-[#89443d] text-[#141210]"
                        : "border-b-2 border-transparent text-[#8d887f] hover:text-[#141210]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <div className="mt-2 h-px bg-[#e1ddd2]" />

            <div className="mt-3.5 flex items-center justify-between gap-4">
              <p className="text-[0.82rem] text-[#807c71]">
                {filtered.length} upcoming gathering
                {filtered.length === 1 ? "" : "s"},{" "}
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

            {canLoadMore ? (
              <div className="flex justify-center pt-8">
                <button
                  type="button"
                  onClick={() => setVisible((count) => count + PAGE_SIZE)}
                  className="border border-[#16140e] px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-[#141210] transition-colors hover:bg-[#16140e] hover:text-[#f2eee3]"
                >
                  Load more gatherings
                </button>
              </div>
            ) : null}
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
