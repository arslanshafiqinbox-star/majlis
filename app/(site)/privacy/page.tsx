import type { Metadata } from "next";
import InfoPage from "@/components/info/InfoPage";

export const metadata: Metadata = {
  title: "Privacy — Khirka Events",
  description: "What Khirka Events stores, and why.",
};

export default function PrivacyPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Privacy"
      lede="This note explains what Khirka Events stores about you. It was last updated on 5 November 2026."
      sections={[
        {
          heading: "Account details",
          paragraphs: [
            "If you create an account we store your name, email address, and a hashed password. If you add an organisation, we also store the organisation name and its email.",
            "We store whether a membership payment is active, and the Stripe customer and subscription identifiers. Card numbers stay with Stripe. We do not keep them.",
          ],
        },
        {
          heading: "Listings and messages",
          paragraphs: [
            "A gathering you submit is stored so it can be reviewed and, if published, shown on Discover. That includes the title, time, place, description, host name, and any photograph.",
            "If you write through the contact page, we store your name, email, and message so we can reply. Newsletter sign-up stores the email address you give.",
          ],
        },
        {
          heading: "How it is used",
          paragraphs: [
            "We use this information to run accounts, show listings, send the newsletter you asked for, and answer messages. We do not sell personal information.",
            "A published listing is visible to anyone who opens the site. Your password, payment identifiers, and contact messages are not.",
          ],
        },
        {
          heading: "Keeping or removing it",
          paragraphs: [
            "Account data stays while the account is open. You can ask for the account, a listing, a newsletter address, or a contact message to be deleted by writing through the contact page.",
            "Sign-in uses a cookie described on the Cookies page. Signing out clears it.",
          ],
        },
      ]}
    />
  );
}
