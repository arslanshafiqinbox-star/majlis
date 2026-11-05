import ArchiveView from "@/components/discover/ArchiveView";
import { listPublicGatherings } from "@/lib/gathering-server";
import { isBeforeThisWeek } from "@/lib/gatherings";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Archive — Khirka Events",
  description: "Gatherings that have already taken place.",
};

export default async function ArchivePage() {
  const gatherings = (await listPublicGatherings())
    .filter((item) => isBeforeThisWeek(item.date))
    .sort((a, b) => b.date.localeCompare(a.date) || b.time.localeCompare(a.time));

  return <ArchiveView gatherings={gatherings} />;
}
