import Link from "next/link";
import { MapPin } from "lucide-react";
import { formatCardDate, type Gathering } from "@/lib/gatherings";

type GatheringCardProps = {
  gathering: Gathering;
  past?: boolean;
};

function milesLabel(miles?: number) {
  if (miles == null) return "";
  const value = Number.isInteger(miles) ? String(miles) : miles.toFixed(1);
  return `${value}mi`;
}

export default function GatheringCard({ gathering, past = false }: GatheringCardProps) {
  const date = formatCardDate(gathering.date);
  const when = `${date.weekday} · ${gathering.time}`.toUpperCase();
  const cadence = (gathering.tags[1] ?? "").trim();
  const place = [gathering.city, milesLabel(gathering.miles)]
    .filter(Boolean)
    .join(" · ")
    .toUpperCase();

  return (
    <article className={past ? "discover-card is-past" : "discover-card"}>
      <Link
        href={`/gatherings/${gathering.id}`}
        className="discover-card-link"
        aria-label={gathering.title}
      />
      <div className="discover-card-day">
        <span>{date.weekday}</span>
        {cadence ? <small>{cadence}</small> : null}
      </div>
      <div className="discover-card-rule" />
      <div className="discover-card-photo">
        {gathering.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={gathering.image} alt="" />
        ) : null}
        {past ? <span className="past-stamp">Past</span> : null}
      </div>
      <div className="discover-card-body">
        <p className="discover-card-when">{when}</p>
        <h3>{gathering.title}</h3>
        {place || cadence ? (
          <p className="discover-card-place">
            <MapPin strokeWidth={1.75} />
            {place ? <span>{place}</span> : null}
            {cadence ? <span className="discover-card-cadence">{cadence}</span> : null}
          </p>
        ) : null}
        {gathering.description ? (
          <p className="discover-card-copy">{gathering.description}</p>
        ) : null}
        {gathering.host ? <p className="discover-card-host">{gathering.host}</p> : null}
      </div>
    </article>
  );
}
