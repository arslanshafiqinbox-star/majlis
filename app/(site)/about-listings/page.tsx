import type { Metadata } from "next";
import InfoPage from "@/components/info/InfoPage";

export const metadata: Metadata = {
  title: "About listings — Khirka Events",
  description: "How gatherings are listed on Khirka Events.",
};

export default function AboutListingsPage() {
  return (
    <InfoPage
      eyebrow="Listings"
      title="About listings"
      lede="A listing is a public notice for one gathering: when it happens, where it meets, and who is hosting it."
      sections={[
        {
          heading: "What you will see",
          paragraphs: [
            "Each listing shows the title, date, time, city, gathering type, and a short description. When a host adds a photograph, it appears beside the title on Discover.",
            "Types follow the same set used across the site: Mawlid, Dhikr, retreats, study and learning, and family gatherings.",
          ],
        },
        {
          heading: "Who can submit one",
          paragraphs: [
            "Anyone with a Khirka account can submit a gathering. Sign in, then use Submit a gathering. New listings are reviewed before they appear on Discover.",
            "The name on the listing should be the person or organisation actually hosting. Do not post a gathering on behalf of a host who has not asked you to.",
          ],
        },
        {
          heading: "Keeping a listing current",
          paragraphs: [
            "If the time, place, or programme changes, update the listing rather than leaving an old notice up. If a gathering is cancelled, remove it so people are not sent to an empty room.",
            "Distance filters use the place you give. A clear city, and a street address when you have one, keeps Near me useful.",
          ],
        },
      ]}
    />
  );
}
