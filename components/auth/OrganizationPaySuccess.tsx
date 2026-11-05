"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import type { PublicUser } from "@/lib/auth-types";
import { getUserSession, setUserSession } from "@/lib/user-session";

export default function OrganizationPaySuccess() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [state, setState] = useState<"working" | "done" | "error">("working");
  const [message, setMessage] = useState("Confirming payment…");

  useEffect(() => {
    const sessionId = searchParams.get("session_id");
    if (!sessionId) {
      setState("error");
      setMessage("Payment could not be confirmed.");
      return;
    }

    fetch("/api/stripe/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId }),
    })
      .then(async (res) => {
        const json = (await res.json()) as {
          ok?: boolean;
          message?: string;
          token?: string;
          user?: PublicUser;
        };
        if (!res.ok || !json.ok || !json.user) {
          throw new Error(json.message ?? "Payment could not be confirmed.");
        }

        const current = getUserSession();
        setUserSession({
          token: json.token || current?.token || "",
          user: json.user,
        });
        setState("done");
        setMessage("Your £10 a month subscription is active.");
      })
      .catch((error: unknown) => {
        setState("error");
        setMessage(error instanceof Error ? error.message : "Payment could not be confirmed.");
      });
  }, [searchParams]);

  useEffect(() => {
    if (state !== "done") return;
    const timer = window.setTimeout(() => {
      router.push("/organization/auth");
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [router, state]);

  return (
    <main className="org-register">
      <div className="mx-auto max-w-2xl">
        <p className="flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#a34a3c]">
          <span className="h-[2px] w-5 bg-[#a34a3c]" />
          For organisations
        </p>
        <h1 className="org-register-title">{state === "done" ? "You're in" : "Payment"}</h1>
        <p className="mt-5 max-w-xl text-[1.05rem] leading-snug text-[#3c3c3c]">{message}</p>
        {state === "done" ? (
          <Link
            href="/organization/auth"
            className="mt-8 inline-flex h-14 items-center justify-center bg-[#111111] px-8 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-[#f4f0e6]"
          >
            Sign in
          </Link>
        ) : null}
        {state === "error" ? (
          <Link
            href="/organization/auth"
            className="mt-8 inline-block font-semibold text-[#141210] underline decoration-[#a34a3c] decoration-2 underline-offset-4"
          >
            Go to sign in
          </Link>
        ) : null}
      </div>
    </main>
  );
}
