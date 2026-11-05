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

  async function signOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    clearUserSession();
    setUser(null);
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 w-full border-y border-[#2c2c2c] bg-[#141414] [height:var(--topbar-height,4.25rem)]">
      <div className="grid h-full w-full grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="flex items-center gap-2 justify-self-start text-white"
        >
          <MajlisMark className="h-3 w-3 text-[#e23b32] sm:h-3.5 sm:w-3.5" />
          <span className="text-[0.72rem] font-bold uppercase leading-none tracking-[0.12em] sm:text-[0.95rem] sm:tracking-[0.14em]">
            Khirka Events
          </span>
        </Link>

        <nav className="flex items-center gap-5 justify-self-center sm:gap-8">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/" || pathname.startsWith("/gatherings")
                : pathname.startsWith("/journal");

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[0.62rem] font-medium uppercase leading-none tracking-[0.16em] transition-colors sm:text-[0.7rem] sm:tracking-[0.18em] ${
                  active
                    ? "pb-1.5 text-white after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-[#c45c3e] after:content-['']"
                    : "text-[#8a8a8a] hover:text-white"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-3">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="hidden max-w-[10rem] truncate text-[0.7rem] font-medium uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-white sm:inline"
              >
                {user.name}
              </Link>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center border border-white/30 px-3 py-2 text-[0.62rem] font-medium uppercase leading-none tracking-[0.14em] text-white transition-colors hover:border-white/70 sm:px-4 sm:text-[0.68rem]"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              href="/organization/auth"
              className="inline-flex items-center gap-2 border border-white/35 px-3 py-2 text-[0.62rem] font-medium uppercase leading-none tracking-[0.12em] text-white transition-colors hover:border-white/70 sm:px-4 sm:text-[0.68rem] sm:tracking-[0.14em]"
            >
              <span className="sm:hidden">Sign in</span>
              <span className="hidden sm:inline">Sign in to submit a gathering</span>
              <span aria-hidden>→</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
