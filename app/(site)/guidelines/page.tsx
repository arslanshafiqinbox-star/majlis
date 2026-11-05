import type { Metadata } from "next";
import InfoPage from "@/components/info/InfoPage";

export const metadata: Metadata = {
  title: "Guidelines — Khirka Events",
  description: "What belongs on Khirka Events, and how to describe a gathering.",
};

export default function GuidelinesPage() {
  return (
    <InfoPage
      eyebrow="For hosts"
      title="Guidelines"
      lede="Khirka lists gatherings people can actually attend. These notes are for anyone writing a listing."
      sections={[
        {
          heading: "What belongs here",
          paragraphs: [
            "Post a real gathering with a set time and a place: a mawlid, a dhikr circle, a retreat, a study evening, or a family gathering.",
            "Do not use a listing for general advertising, fundraising with no gathering attached, or an event you are not hosting.",
          ],
        },
        {
          heading: "Say what is true",
          paragraphs: [
            "Give the date, start time, and city as they will be on the day. If booking is required, or if the gathering is for sisters, brothers, or families only, say so in the description.",
            "Use the host name people will recognise at the door. A verified organisation is marked only after that organisation holds the account.",
          ],
        },
        {
          heading: "How to write it",
          paragraphs: [
            "A short description is enough: what will happen, who it is for, and anything a guest should bring. Skip slogans and long quotations.",
            "Photographs should be of the place, the gathering, or a simple related image. Do not use a picture of someone who has not agreed to be shown.",
          ],
        },
        {
          heading: "At the gathering",
          paragraphs: [
            "The listing is an invitation, not a promise Khirka can keep for you. Hosts are responsible for the room, the welcome, and the safety of the people who come.",
            "Listings that mislead, harass, or have nothing to do with a gathering are removed.",
          ],
        },
      ]}
    />
  );
}
