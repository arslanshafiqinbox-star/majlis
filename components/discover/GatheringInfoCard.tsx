"use client";

import Link from "next/link";
import {
  Calendar,
  CircleCheck,
  Link2,
  MapPin,
  Share2,
  UserRound,
} from "lucide-react";
import { useState, type ReactNode } from "react";

function formatWhen(value: string) {
  const date = new Date(value);
  const day = date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const time = date
    .toLocaleTimeString("en-GB", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .replace(/\s/g, "")
    .toLowerCase();
  return `${day} · ${time}`;
}

function icsStamp(date: Date) {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

function asHref(value: string) {
  if (/^https?:\/\//i.test(value)) return value;
  if (/^[\w.-]+\.[a-z]{2,}([/?#].*)?$/i.test(value)) return `https://${value}`;
  return null;
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-[#e4dfd6] py-4 last:border-b-0">
      <p className="flex items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-[#a34a3c]">
        <span>{icon}</span>
        {label}
      </p>
      <div className="mt-1.5 pl-6 text-[0.95rem] leading-snug text-[#141210]">
        {children}
      </div>
    </div>
  );
}

type GatheringInfoCardProps = {
  title: string;
  datetime: string;
  location: string;
  locationLink: string;
  host: string;
  verified: boolean;
  attendance: string;
  booking: string;
};

export default function GatheringInfoCard({
  title,
  datetime,
  location,
  locationLink,
  host,
  verified,
  attendance,
  booking,
}: GatheringInfoCardProps) {
  const [copied, setCopied] = useState(false);
  const locationHref = asHref(locationLink);
  const bookingHref = asHref(booking);

  function addToCalendar() {
    const start = new Date(datetime);
    const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Khirka Events//Gathering//EN",
      "BEGIN:VEVENT",
      `DTSTAMP:${icsStamp(new Date())}`,
      `DTSTART:${icsStamp(start)}`,
      `DTEND:${icsStamp(end)}`,
      `SUMMARY:${title.replace(/\n/g, " ")}`,
      `LOCATION:${location.replace(/\n/g, " ")}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${title.replace(/[^\w]+/g, "-").replace(/^-|-$/g, "") || "gathering"}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({ title, url });
      return;
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="border border-[#ddd8cc] bg-[#f7f4ee] px-5 py-2">
      <InfoRow icon={<Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />} label="Date & time">
        {formatWhen(datetime)}
      </InfoRow>

      <InfoRow icon={<MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />} label="Location">
        <p>{location}</p>
        {locationHref ? (
          <a
            href={locationHref}
            target="_blank"
            rel="noreferrer"
            className="mt-1 inline-block text-[0.92rem] text-[#a34a3c] underline decoration-[#a34a3c] underline-offset-2"
          >
            View location
          </a>
        ) : null}
      </InfoRow>

      <InfoRow icon={<UserRound className="h-3.5 w-3.5" strokeWidth={1.75} />} label="Organiser">
        {host}
        {verified ? ", Verified" : ""}
      </InfoRow>

      {attendance ? (
        <InfoRow
          icon={<CircleCheck className="h-3.5 w-3.5" strokeWidth={1.75} />}
          label="Attendance"
        >
          {attendance}
        </InfoRow>
      ) : null}

      {booking ? (
        <InfoRow icon={<Link2 className="h-3.5 w-3.5" strokeWidth={1.75} />} label="Booking or website">
          {bookingHref ? (
            <a
              href={bookingHref}
              target="_blank"
              rel="noreferrer"
              className="break-all underline decoration-[#141210]/30 underline-offset-2"
            >
              {booking}
            </a>
          ) : (
            booking
          )}
        </InfoRow>
      ) : null}

      <div className="grid gap-2.5 py-5">
        <button
          type="button"
          onClick={addToCalendar}
          className="h-11 w-full border border-[#1c1c1c] bg-transparent text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#141210] transition-colors hover:bg-[#141210] hover:text-[#f4f0e6]"
        >
          Add to calendar
        </button>
        <button
          type="button"
          onClick={() => void share()}
          className="inline-flex h-11 w-full items-center justify-center gap-2 border border-[#ddd8cc] bg-transparent text-[0.72rem] font-bold uppercase tracking-[0.14em] text-[#141210]"
        >
          <Share2 className="h-3.5 w-3.5" strokeWidth={1.75} />
          {copied ? "Link copied" : "Share"}
        </button>
      </div>

      <p className="pb-4 text-[0.78rem] leading-snug text-[#8a8680]">
        Run by {host}, not Khirka Events. Please check details with them before you go.{" "}
        <Link href="/about-listings" className="text-[#141210] underline decoration-[#a34a3c] underline-offset-2">
          About listings
        </Link>
      </p>
    </div>
  );
}
