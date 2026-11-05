"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import MajlisMark from "@/components/MajlisMark";
import { clearAdminSession, isAdminSignedIn } from "@/lib/admin-session";

const navLinks = [
  { href: "/admin/users", label: "Users" },
  { href: "/admin/admins", label: "Admins" },
  { href: "/admin/gatherings", label: "Gatherings" },
  { href: "/admin/journal", label: "Journal" },
  { href: "/admin/newsletter", label: "Newsletter" },
];

function navClass(active: boolean) {
  return `text-[0.78rem] font-medium transition-colors hover:text-white sm:text-[0.8rem] ${
    active ? "text-white" : "text-white/70"
  }`;
}

export default function AdminTopBar() {
  const pathname = usePathname();
  const router = useRouter();
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    setSignedIn(isAdminSignedIn());
  }, [pathname]);

  async function signOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    clearAdminSession();
    router.push("/admin");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#1a2418]">
      <div className="flex flex-col gap-3 px-4 py-3 sm:h-14 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:px-8 sm:py-0">
        <Link
          href={signedIn ? "/admin/home" : "/admin"}
          className="flex shrink-0 items-center gap-2 text-white sm:gap-2.5"
        >
          <MajlisMark className="h-4 w-4" />
          <span className="font-[family-name:var(--font-display)] text-lg leading-none tracking-[-0.02em]">
            Majlis
          </span>
          <span className="rounded-full bg-white/15 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-white/80">
            Admin
          </span>
        </Link>

        {signedIn ? (
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:justify-end sm:gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={navClass(pathname.startsWith(link.href))}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={signOut}
              className="text-[0.78rem] font-medium text-white/70 transition-colors hover:text-white sm:text-[0.8rem]"
            >
              Log out
            </button>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
