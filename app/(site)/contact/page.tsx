import type { Metadata } from "next";
import ContactForm from "@/components/info/ContactForm";
import InfoPage from "@/components/info/InfoPage";

export const metadata: Metadata = {
  title: "Contact — Khirka Events",
  description: "Write to Khirka Events.",
};

export default function ContactPage() {
  return (
    <InfoPage
      eyebrow="Khirka"
      title="Contact"
      lede="Write about a listing, an account, or something on the site that looks wrong. For the time and place of a gathering, the host named on that listing is the person who knows."
      sections={[
        {
          heading: "What to include",
          paragraphs: [
            "Tell us the gathering title or the email on the account, and what you need changed. A short note is enough.",
          ],
        },
      ]}
    >
      <ContactForm />
    </InfoPage>
  );
}
