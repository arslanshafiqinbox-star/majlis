"use client";

import Link from "next/link";
import { Reem_Kufi } from "next/font/google";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

const arabic = Reem_Kufi({
  weight: "600",
  subsets: ["arabic"],
});

const footerNav = [
  { href: "/", label: "Discover" },
  { href: "/journal/archive", label: "Archive" },
  { href: "/organization/auth", label: "Submit a gathering" },
];

const footerMeta = [
  { href: "/about-listings", label: "About listings" },
  { href: "/guidelines", label: "Guidelines" },
  { href: "/terms", label: "Terms" },
  { href: "/privacy", label: "Privacy" },
  { href: "/cookies", label: "Cookies" },
  { href: "/contact", label: "Contact" },
];

export default function SiteFooter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || busy) return;

    setBusy(true);
    setError(null);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !json.ok) {
        setError(json.message ?? "Could not subscribe.");
        return;
      }
      setSent(true);
    } catch {
      setError("Could not subscribe.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <footer id="site-footer">
      <section className="border-t border-[#d9d4c8] bg-[#f2eee3] px-5 py-14 sm:px-[clamp(1.25rem,8vw,7.5rem)] sm:py-24">
        <div className="mx-auto max-w-[40rem] text-center">
          <p className="flex items-center justify-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#89443d]">
            <span className="h-px w-3.5 bg-[#89443d]" />
            Stay in the loop
          </p>
          <h2 className="footer-headline mt-5 text-[#141210]">
            Get the latest events
            <br />
            sent to your inbox
          </h2>
          <p className="mt-5 text-[0.92rem] text-[#8d887f]">
            One short email occasionally. Unsubscribe whenever you like.
          </p>

          {sent ? (
            <p className="mt-10 text-[0.95rem] text-[#141210]">
              You&apos;re on the list.
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mx-auto mt-8 flex max-w-[34rem] border border-[#c9c4ba]"
            >
              <label className="min-w-0 flex-1">
                <span className="sr-only">Email address</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="h-12 w-full bg-transparent px-3 text-[0.68rem] font-medium uppercase tracking-[0.08em] text-[#141210] outline-none placeholder:text-[#8d887f] sm:px-4 sm:text-[0.72rem] sm:tracking-[0.14em]"
                />
              </label>
              <button
                type="submit"
                disabled={busy}
                aria-label={busy ? "Saving" : "Subscribe"}
                className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#141210] text-white transition-opacity hover:opacity-85 disabled:opacity-50"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </form>
          )}
          {error ? (
            <p className="mt-4 text-[0.85rem] text-[#89443d]">{error}</p>
          ) : null}
        </div>
      </section>

      <section className="overflow-x-clip bg-[#101010] px-4 pb-6 pt-10 text-[#f2eee3] sm:px-[clamp(1.25rem,8vw,7.5rem)] sm:pb-5 sm:pt-16">
        <p className="footer-wordmark text-center text-[#f4f0e6] transition-colors duration-200 hover:text-[#a34a3c]">
          Khirka
        </p>
        <p
          className={`${arabic.className} footer-arabic text-center text-[#a34a3c]`}
          lang="ar"
          dir="rtl"
        >
          خرقة
        </p>

        <div className="mt-8 border-t border-white/15 sm:mt-10" />

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 px-1 py-5 sm:gap-x-8">
          {footerNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative pb-1 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#f4f0e6] transition-colors duration-200 hover:text-[#a34a3c] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#a34a3c] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-white/15" />

        <div className="flex flex-col items-center gap-4 py-5 text-center sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-3 sm:py-4 sm:text-left">
          <p className="text-[0.62rem] uppercase tracking-[0.14em] text-[#8a8680] sm:justify-self-start sm:tracking-[0.16em]">
            © {new Date().getFullYear()} Khirka Events
          </p>
          <nav className="flex max-w-sm flex-wrap items-center justify-center gap-x-4 gap-y-2.5 sm:max-w-none">
            {footerMeta.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative pb-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-[#8a8680] transition-colors duration-200 hover:text-[#a34a3c] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#a34a3c] after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              const footer = document.getElementById("site-footer");
              let parent = footer?.parentElement ?? null;
              while (parent) {
                const overflow = getComputedStyle(parent).overflowY;
                if (overflow === "auto" || overflow === "scroll") {
                  parent.scrollTo({ top: 0, behavior: "smooth" });
                  return;
                }
                parent = parent.parentElement;
              }
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="relative pb-1 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-[#f4f0e6] transition-colors duration-200 hover:text-[#a34a3c] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#a34a3c] after:transition-transform after:duration-200 hover:after:scale-x-100 sm:justify-self-end sm:text-right"
          >
            Back to top ↑
          </button>
        </div>
      </section>
    </footer>
  );
}
