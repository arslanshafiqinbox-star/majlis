import type { Metadata } from "next";
import InfoPage from "@/components/info/InfoPage";

export const metadata: Metadata = {
  title: "Terms — Khirka Events",
  description: "Terms for using Khirka Events.",
};

export default function TermsPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Terms"
      lede="These terms cover use of the Khirka Events site, accounts, and listings. They were last updated on 5 November 2026."
      sections={[
        {
          heading: "Using the site",
          paragraphs: [
            "You may browse gatherings, keep a journal note, and, with an account, submit a listing. Do not scrape the site, break into an account that is not yours, or interfere with the service.",
            "Khirka may refuse a listing, close an account, or change the site when needed to run it.",
          ],
        },
        {
          heading: "Your account",
          paragraphs: [
            "You are responsible for the email and password on your account, and for listings posted from it. Tell us if you think someone else is using the account.",
            "Organisation membership, where it is offered, is billed through Stripe. Fees, if any, are shown before you pay.",
          ],
        },
        {
          heading: "Listings and the journal",
          paragraphs: [
            "You keep ownership of the text and images you submit. You give Khirka permission to display them on the site, in listing pages, and in emails about gatherings.",
            "A listing is the host’s notice. Khirka does not organise the gathering and is not a party to what happens there.",
          ],
        },
        {
          heading: "Liability",
          paragraphs: [
            "The site is provided as it is. We do not guarantee that every listing is complete, current, or that a gathering will go ahead.",
            "Nothing on the site is legal, religious, or safety advice. If a gathering’s details matter, confirm them with the host.",
          ],
        },
      ]}
    />
  );
}
