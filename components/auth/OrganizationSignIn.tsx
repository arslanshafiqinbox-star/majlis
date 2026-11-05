"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Toast from "@/components/auth/Toast";
import type { PublicUser } from "@/lib/auth-types";
import { setUserSession } from "@/lib/user-session";

export default function OrganizationSignIn() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (searchParams.get("created") !== "1") return;
    setToast("Account created. You can sign in now.");
    router.replace("/organization/auth", { scroll: false });
    const hide = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(hide);
  }, [router, searchParams]);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;

    setBusy(true);
    setError(null);

    try {
      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        message?: string;
        token?: string;
        user?: PublicUser;
      };

      if (!res.ok || !json.ok || !json.token || !json.user) {
        setError(json.message ?? "Could not sign in.");
        return;
      }

      setUserSession({
        token: json.token,
        user: json.user,
      });
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Could not sign in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="org-signin">
      {toast ? <Toast message={toast} /> : null}
      <div className="org-signin-card">
        <p className="flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#a34a3c]">
          <span className="h-[2px] w-5 bg-[#a34a3c]" />
          For organisations
        </p>
        <h1 className="org-signin-title">
          Sign in
        </h1>
        <p className="mt-4 max-w-[18rem] text-[0.98rem] leading-snug text-[#3a3a3a]">
          Sign in to manage your organisation&apos;s gatherings and
          subscription.
        </p>

        <form onSubmit={handleSubmit} className="mt-8">
          <label className="block">
            <span className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#8d887f]">
              Email address
            </span>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@organisation.com"
              className="mt-2 h-11 w-full border border-[#16140e] bg-transparent px-3 text-[0.95rem] text-[#141210] outline-none placeholder:text-[#8d887f]"
            />
          </label>

          <label className="mt-5 block">
            <span className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#8d887f]">
              Password
            </span>
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 h-11 w-full border border-[#16140e] bg-transparent px-3 text-[0.95rem] text-[#141210] outline-none"
            />
          </label>

          {error ? (
            <p className="mt-4 text-[0.85rem] text-[#89443d]">{error}</p>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="mt-6 h-12 w-full bg-[#141210] text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#f4f0e6] transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 border-t border-[#d9d4c8] pt-5 text-center text-[0.92rem] text-[#5c574f]">
          New to Khirka Events?{" "}
          <Link
            href="/organization/auth/register"
            className="font-bold text-[#141210] underline decoration-[#a34a3c] decoration-2 underline-offset-4"
          >
            Register
          </Link>
        </p>
      </div>
    </main>
  );
}
