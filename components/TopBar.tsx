"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import MajlisMark from "@/components/MajlisMark";
import type { PublicUser } from "@/lib/auth-types";
import { clearUserSession, getUserSession } from "@/lib/user-session";

const navLinks = [
  { href: "/", label: "Discover" },
  { href: "/journal/archive", label: "Archive" },
];

export default function TopBar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<PublicUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const session = getUserSession();
    if (session?.user) {
      setUser(session.user);
      return;
    }

    let cancelled = false;
    fetch("/api/auth/me")
      .then(async (res) => {
        if (!res.ok) return null;
        const json = (await res.json()) as { user?: PublicUser };
        return json.user ?? null;
      })
      .then((next) => {
        if (!cancelled) setUser(next);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  async function signOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    clearUserSession();
    setUser(null);
    router.push("/");
    router.refresh();
  }

  function linkIsActive(href: string) {
    return href === "/"
      ? pathname === "/" || pathname.startsWith("/gatherings")
      : pathname.startsWith("/journal");
  }

  const accountActions = user ? (
    <>
      <Link href="/dashboard" className="site-account">
        {user.name}
      </Link>
      <button type="button" onClick={signOut} className="site-signin">
        Sign out
      </button>
    </>
  ) : (
    <Link href="/organization/auth" className="site-signin">
      <span className="site-signin-short">Sign in</span>
      <span className="site-signin-long">Sign in to submit a gathering</span>
      <span aria-hidden>→</span>
    </Link>
  );

  return (
    <header className={menuOpen ? "site-topbar is-menu-open" : "site-topbar"}>
      <Link href="/" className="site-brand">
        <MajlisMark className="site-brand-mark" />
        <span>Khirka Events</span>
      </Link>

      <nav className="site-nav" aria-label="Primary">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={linkIsActive(link.href) ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="site-topbar-end">{accountActions}</div>

      <button
        type="button"
        className="site-menu-button"
        aria-expanded={menuOpen}
        aria-controls="site-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
        <span className="site-menu-label">{menuOpen ? "Close menu" : "Open menu"}</span>
      </button>

      <div id="site-menu" className={menuOpen ? "site-menu is-open" : "site-menu"}>
        <nav aria-label="Mobile">
          <Link href="/" aria-current={linkIsActive("/") ? "page" : undefined}>
            <span className="site-menu-index">01</span>
            <span className="site-menu-title">Discover</span>
          </Link>
          <Link
            href="/journal/archive"
            aria-current={linkIsActive("/journal/archive") ? "page" : undefined}
          >
            <span className="site-menu-index">02</span>
            <span className="site-menu-title">Archive</span>
          </Link>
          <Link href={user ? "/dashboard" : "/organization/auth"}>
            <span className="site-menu-index">03</span>
            <span className="site-menu-title">
              Submit a
              <br />
              gathering
            </span>
          </Link>
        </nav>
        <p className="site-menu-foot">
          <span>© 2026 Khirka Events</span>
          {user ? (
            <button type="button" onClick={signOut}>
              Sign out
            </button>
          ) : null}
        </p>
      </div>
    </header>
  );
}
