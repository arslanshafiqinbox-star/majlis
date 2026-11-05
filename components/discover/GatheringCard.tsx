import Link from "next/link";
import { formatCardDate, type Gathering } from "@/lib/gatherings";

type GatheringCardProps = {
  gathering: Gathering;
};

export default function GatheringCard({ gathering }: GatheringCardProps) {
  const date = formatCardDate(gathering.date);
  const when =
    `${date.weekday} ${date.day} ${date.month} · ${gathering.time}`.toUpperCase();

  return (
    <article className="relative flex items-start gap-4 py-5">
      <Link
        href={`/gatherings/${gathering.id}`}
        className="absolute inset-0"
        aria-label={gathering.title}
      />
      <div className="flex h-[5.25rem] items-stretch gap-4">
        <div className="w-px shrink-0 bg-[#16140e]" />
        <div className="h-full w-[7.15rem] shrink-0 bg-[#c2c2c2]">
          {gathering.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={gathering.image}
              alt=""
              className="h-full w-full object-cover"
            />
          ) : null}
        </div>
      </div>

      <div className="min-w-0 flex-1 pt-1">
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#89443d]">
          {when}
        </p>
        <h3 className="mt-1.5 font-[family-name:var(--font-poster)] text-[1.85rem] uppercase leading-[0.88] tracking-[0.01em] text-[#141210] sm:text-[2.35rem] lg:text-[2.7rem]">
          {gathering.title}
        </h3>
      </div>
    </article>
  );
}
