import DiscoverView from "@/components/discover/DiscoverView";
import { listPublicGatherings } from "@/lib/gathering-server";
import { isBeforeThisWeek } from "@/lib/gatherings";

export const dynamic = "force-dynamic";

export default async function Home() {
  const gatherings = (await listPublicGatherings()).filter(
    (item) => !isBeforeThisWeek(item.date)
  );
  return <DiscoverView gatherings={gatherings} />;
}
