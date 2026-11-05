import type { Metadata } from "next";
import InfoPage from "@/components/info/InfoPage";

export const metadata: Metadata = {
  title: "Cookies — Khirka Events",
  description: "The cookie Khirka Events uses to keep you signed in.",
};

export default function CookiesPage() {
  return (
    <InfoPage
      eyebrow="Legal"
      title="Cookies"
      lede="Khirka uses one cookie so a signed-in visit stays signed in. This note was last updated on 5 November 2026."
      sections={[
        {
          heading: "The sign-in cookie",
          paragraphs: [
            "When you sign in, the site sets a cookie named majlis_token. It holds a signed token for your account, not your password.",
            "The cookie is httpOnly, so page scripts cannot read it. It is sent only to this site, lasts seven days, and is marked secure when the site is served over HTTPS.",
          ],
        },
        {
          heading: "What it is for",
          paragraphs: [
            "The cookie lets the site know which account is browsing, so you can open the dashboard, submit a gathering, and sign out without typing the password on every page.",
            "Visitors who never sign in do not get this cookie.",
          ],
        },
        {
          heading: "What we do not set",
          paragraphs: [
            "Khirka does not set advertising cookies and does not use a third-party analytics cookie on these pages.",
            "Signing out clears the cookie. You can also remove it in your browser. After that you will need to sign in again.",
          ],
        },
      ]}
    />
  );
}
