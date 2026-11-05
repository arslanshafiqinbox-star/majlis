import Link from "next/link";
import { MapPin } from "lucide-react";
import type { Gathering } from "@/lib/gatherings";

function whenLine(gathering: Gathering) {
  const date = new Date(`${gathering.date}T12:00:00`);
  const weekday = date.toLocaleDateString("en-GB", { weekday: "short" });
  const day = date.getDate();
  const month = date.toLocaleDateString("en-GB", { month: "short" });
  return `${weekday} ${day} ${month} · ${gathering.time}`.toUpperCase();
}

function placeLine(gathering: Gathering) {
  const parts = [gathering.city];
  if (gathering.miles != null) parts.push(`${gathering.miles}mi`);
  const attendance = gathering.tags[1];
  if (attendance) parts.push(attendance);
  return parts.join(" · ");
}

function monthGroups(items: Gathering[]) {
  const groups: { label: string; items: Gathering[] }[] = [];
  for (const item of items) {
    const label = new Date(`${item.date}T12:00:00`)
      .toLocaleDateString("en-GB", { month: "long", year: "numeric" })
      .toUpperCase();
    const last = groups[groups.length - 1];
    if (last?.label === label) last.items.push(item);
    else groups.push({ label, items: [item] });
  }
  return groups;
}

export default function ArchiveView({ gatherings }: { gatherings: Gathering[] }) {
  const groups = monthGroups(gatherings);

  return (
    <main className="bg-[#f3efe6] px-[clamp(1.25rem,6vw,5.5rem)] pb-20 pt-10 text-[#141210]">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#a34a3c]">
              <span className="h-[2px] w-5 bg-[#a34a3c]" />
              Archive
            </p>
            <h1 className="archive-title">
              Past
              <br />
              gatherings
            </h1>
          </div>
          <p className="max-w-[16rem] text-[0.98rem] leading-snug text-[#6d6862] lg:mb-4 lg:text-right">
            Gatherings that have already taken place, most recent first.
          </p>
        </div>

        <p className="mt-10 text-[0.92rem] text-[#8a8680]">
          {gatherings.length} past gathering{gatherings.length === 1 ? "" : "s"}
        </p>

        {groups.length === 0 ? (
          <p className="mt-8 text-[0.98rem] text-[#6d6862]">
            Nothing from before this week yet.
          </p>
        ) : (
          groups.map((group) => (
            <section key={group.label} className="mt-8">
              <p className="flex items-center gap-3">
                <span className="border border-[#16140e] px-1.5 py-[0.2rem] text-[0.62rem] font-bold uppercase leading-none tracking-[0.12em]">
                  {group.label}
                </span>
                <span className="h-px flex-1 bg-[#16140e]" />
              </p>
              <ul>
                {group.items.map((gathering) => {
                  const date = new Date(`${gathering.date}T12:00:00`);
                  return (
                    <li key={gathering.id} className="border-b border-[#e1ddd2]">
                      <Link
                        href={`/gatherings/${gathering.id}`}
                        className="flex items-start gap-3 py-6 sm:gap-5"
                      >
                        <div className="w-9 shrink-0 pt-1 text-center sm:w-12">
                          <p className="text-[1.7rem] font-medium leading-none text-[#8a8680] sm:text-[2.35rem]">
                            {date.getDate()}
                          </p>
                          <p className="mt-1 text-[0.58rem] uppercase tracking-[0.12em] text-[#8a8680]">
                            {date.toLocaleDateString("en-GB", { month: "short" })}
                          </p>
                        </div>
                        <div className="mt-1 h-20 w-px shrink-0 bg-[#16140e] sm:h-24" />
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-[#d7d2c8] sm:h-24 sm:w-28">
                          {gathering.image ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={gathering.image}
                              alt=""
                              className="h-full w-full object-cover"
                            />
                          ) : null}
                          <span className="past-stamp">Past</span>
                        </div>
                        <div className="min-w-0 pt-0.5">
                          <p className="text-[0.68rem] font-medium uppercase tracking-[0.12em] text-[#8a8680]">
                            {whenLine(gathering)}
                          </p>
                          <h2 className="mt-1 font-[family-name:var(--font-poster)] text-[1.15rem] uppercase leading-[0.95] tracking-[0.01em] sm:text-[1.55rem]">
                            {gathering.title}
                          </h2>
                          <p className="mt-1.5 flex items-center gap-1.5 text-[0.68rem] uppercase tracking-[0.08em] text-[#8a8680]">
                            <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.75} />
                            <span className="truncate">{placeLine(gathering)}</span>
                          </p>
                          {gathering.description ? (
                            <p className="mt-2 line-clamp-2 max-w-xl text-[0.9rem] leading-snug text-[#4a463f]">
                              {gathering.description}
                            </p>
                          ) : null}
                          <p className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#6d6862]">
                            {gathering.verified ? gathering.host : "Community-hosted"}
                          </p>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))
        )}
      </div>
    </main>
  );
}
