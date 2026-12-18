import GatheringCard from "@/components/discover/GatheringCard";
import type { Gathering } from "@/lib/gatherings";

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
    <main className="bg-[#f3efe6] px-[clamp(1.25rem,5vw,4.5rem)] pb-20 pt-8 text-[#141210] sm:pt-12">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-8">
          <div className="min-w-0">
            <p className="flex items-center gap-2.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-[#a34a3c]">
              <span className="h-[2px] w-5 bg-[#a34a3c]" />
              Archive
            </p>
            <h1 className="archive-title">
              <span>Past</span>
              <span>gatherings</span>
            </h1>
          </div>
          <p className="max-w-[15rem] text-[0.95rem] leading-[1.35] text-[#8a8680] lg:mb-2 lg:justify-self-end lg:text-right">
            Gatherings that have already taken place, most recent first.
          </p>
        </div>

        <p className="mt-12 text-[0.84rem] text-[#b0aaa2] sm:mt-16">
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
                <span className="border border-[#16140e] px-2.5 py-1.5 text-[0.95rem] font-bold uppercase leading-none tracking-[0.12em]">
                  {group.label}
                </span>
                <span className="h-px flex-1 bg-[#16140e]" />
              </p>
              <div className="mt-2">
                {group.items.map((gathering) => (
                  <GatheringCard key={gathering.id} gathering={gathering} past />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </main>
  );
}
