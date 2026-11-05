import Link from "next/link";
import GatheringInfoCard from "@/components/discover/GatheringInfoCard";
import type { PublicGatheringDetail } from "@/lib/gathering-server";
import { GATHERING_TYPES } from "@/lib/gatherings";

export default function GatheringArticle({
  gathering,
}: {
  gathering: PublicGatheringDetail;
}) {
  const typeLabel =
    GATHERING_TYPES.find((item) => item.id === gathering.type_id)?.label ??
    gathering.type;
  const place = gathering.country
    ? `${gathering.location}, ${gathering.country}`
    : gathering.location;

  return (
    <main className="gathering-page">
      <article className="mx-auto w-full max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#6d6862] transition-colors hover:text-[#141210]"
        >
          <span aria-hidden>←</span>
          Back to discover
        </Link>

        <p className="mt-10 flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#a34a3c]">
          <span className="h-[2px] w-5 bg-[#a34a3c]" />
          {typeLabel}
        </p>
        <h1 className="gathering-title">{gathering.title}</h1>
        <div className="gathering-rule" />

        <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_20.5rem] lg:gap-x-14">
          <div className="min-w-0">
            <h2 className="gathering-heading">About this gathering</h2>
            <div
              className="mt-5 max-w-[40rem] text-[0.98rem] leading-[1.65] text-[#4a463f] [&_a]:text-[#141210] [&_a]:underline [&_a]:underline-offset-4 [&_p]:mb-3 [&_p:last-child]:mb-0"
              dangerouslySetInnerHTML={{ __html: gathering.about }}
            />

            <div className="mt-12 flex items-center gap-4 border border-[#1c1c1c] px-4 py-4 sm:px-5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#1c1c1c] text-[0.85rem] font-bold tracking-[0.06em] text-[#141210]">
                {gathering.hostInitials}
              </span>
              <div>
                <p className="text-[0.78rem] font-bold uppercase tracking-[0.08em] text-[#141210]">
                  Hosted by {gathering.host}
                </p>
                <p className="mt-1 text-[0.86rem] text-[#6d6862]">
                  {gathering.verified ? "Verified organisation" : "Community-hosted"}
                  {gathering.hostSince ? ` · Hosting since ${gathering.hostSince}` : ""}
                </p>
              </div>
            </div>

            {gathering.speakers.length ? (
              <section className="mt-12">
                <h2 className="gathering-heading">Speakers & reciters</h2>
                <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
                  {gathering.speakers.map((speaker) => (
                    <div key={`${speaker.speaker_name}-${speaker.role}`}>
                      <p className="font-[family-name:var(--font-poster)] text-[1.15rem] uppercase leading-none tracking-[0.02em] text-[#141210]">
                        {speaker.speaker_name}
                      </p>
                      {speaker.role ? (
                        <p className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#a34a3c]">
                          {speaker.role}
                        </p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </section>
            ) : null}

            {gathering.gathering_photos.length ? (
              <div className="mt-10 grid gap-6">
                {gathering.gathering_photos.map((src) => (
                  <div key={src} className="overflow-hidden bg-[#e7e1d4]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="h-auto w-full object-cover" />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="lg:sticky lg:top-[calc(var(--topbar-height,4.25rem)+1.25rem)]">
            <GatheringInfoCard
              title={gathering.title}
              datetime={gathering.datetime}
              location={place}
              locationLink={gathering.location_link}
              host={gathering.host}
              verified={gathering.verified}
              attendance={gathering.attendance}
              booking={gathering.booking}
            />
          </aside>
        </div>
      </article>
    </main>
  );
}
