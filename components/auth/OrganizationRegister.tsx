"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import type { PublicUser } from "@/lib/auth-types";
import { setUserSession } from "@/lib/user-session";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Eyebrow({ children }: { children: string }) {
  return (
    <p className="flex items-center gap-2.5 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#a34a3c]">
      <span className="h-[2px] w-5 bg-[#a34a3c]" />
      {children}
    </p>
  );
}

function LineField({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#6d6862]">
        {label}
      </span>
      <input {...props} className="org-line-input" />
    </label>
  );
}

export default function OrganizationRegister() {
  const searchParams = useSearchParams();
  const cancelled = searchParams.get("cancelled") === "1";
  const [name, setName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postcode, setPostcode] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;

    setError(null);
    if (!name.trim() || !organisation.trim() || !address.trim() || !city.trim() || !postcode.trim()) {
      setError("Fill in your name, organisation, and address.");
      return;
    }
    if (!emailPattern.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (!agreed) {
      setError("Agree to the terms to start the subscription.");
      return;
    }

    setBusy(true);
    try {
      const signup = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          businessName: organisation.trim(),
          businessEmail: email.trim(),
          address: address.trim(),
          city: city.trim(),
          postcode: postcode.trim(),
          password,
          passwordAgain: password,
        }),
      });
      const created = (await signup.json()) as { ok?: boolean; message?: string };
      const alreadyRegistered = signup.status === 409;
      if (!alreadyRegistered && (!signup.ok || !created.ok)) {
        setError(created.message ?? "Could not create the account.");
        return;
      }

      const signin = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const session = (await signin.json()) as {
        ok?: boolean;
        message?: string;
        token?: string;
        user?: PublicUser;
      };
      if (!signin.ok || !session.ok || !session.token || !session.user) {
        setError(
          alreadyRegistered
            ? "This email is already registered. Sign in to finish the subscription."
            : (session.message ?? "Account created. Sign in to finish payment.")
        );
        return;
      }
      setUserSession({ token: session.token, user: session.user });

      const checkout = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ next: "organization" }),
      });
      const payment = (await checkout.json()) as { ok?: boolean; message?: string; url?: string };
      if (!checkout.ok || !payment.ok || !payment.url) {
        setError(payment.message ?? "Could not start payment.");
        return;
      }

      window.location.href = payment.url;
    } catch {
      setError("Could not start the subscription.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="org-register">
      <div className="mx-auto max-w-2xl">
        <Eyebrow>For organisations</Eyebrow>
        <h1 className="org-register-title">Register</h1>
        <p className="mt-5 max-w-xl text-[1.05rem] leading-snug text-[#3c3c3c]">
          List your gatherings in the Khirka Events feed and reach people looking for them.
        </p>

        <div className="mt-8 border border-[#a34a3c] px-5 py-4">
          <p className="text-[1.02rem] font-bold uppercase tracking-[0.03em] text-[#a34a3c]">
            £10 a month.
          </p>
          <p className="mt-2 max-w-xl text-[0.98rem] leading-snug text-[#3c3c3c]">
            Post up to 10 gatherings a month. Edit or cancel a listing at any time, and cancel the
            subscription whenever you like.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-10">
          {cancelled ? (
            <p className="mb-6 text-[0.95rem] text-[#a34a3c]">
              Payment was cancelled. Submit again with the same email and password to subscribe.
            </p>
          ) : null}

          <div className="grid gap-7">
            <LineField
              label="Your name"
              name="name"
              autoComplete="name"
              placeholder="Full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <LineField
              label="Organisation name"
              name="organisation"
              autoComplete="organization"
              placeholder="e.g. The Rose Assembly"
              value={organisation}
              onChange={(event) => setOrganisation(event.target.value)}
            />
            <LineField
              label="Address"
              name="address"
              autoComplete="street-address"
              placeholder="Street address"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
            />
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-[1.4fr_0.8fr] sm:gap-10">
              <LineField
                label="City"
                name="city"
                autoComplete="address-level2"
                value={city}
                onChange={(event) => setCity(event.target.value)}
              />
              <LineField
                label="Postcode"
                name="postcode"
                autoComplete="postal-code"
                value={postcode}
                onChange={(event) => setPostcode(event.target.value)}
              />
            </div>
          </div>

          <div className="mt-12">
            <Eyebrow>Sign-in details</Eyebrow>
            <div className="mt-6 grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-10">
              <LineField
                label="Email address"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@organisation.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <LineField
                label="Password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
          </div>

          <label className="mt-8 flex items-start gap-3 text-[0.98rem] leading-snug text-[#2c2c2c]">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              className="mt-1 h-4 w-4 accent-[#141210]"
            />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="underline decoration-[#a34a3c] underline-offset-2">
                Terms of Use
              </Link>{" "}
              and{" "}
              <Link href="/guidelines" className="underline decoration-[#a34a3c] underline-offset-2">
                Listing Guidelines
              </Link>
              , and I&apos;ve read the{" "}
              <Link href="/privacy" className="underline decoration-[#a34a3c] underline-offset-2">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          {error ? <p className="mt-5 text-[0.95rem] text-[#a34a3c]">{error}</p> : null}

          <button
            type="submit"
            disabled={busy}
            className="mt-6 h-14 w-full bg-[#111111] text-[0.78rem] font-bold uppercase tracking-[0.14em] text-[#f4f0e6] transition-opacity hover:opacity-85 disabled:opacity-50"
          >
            {busy ? "Starting subscription…" : "Start subscription, £10 a month"}
          </button>
        </form>

        <p className="mt-6 text-center text-[0.98rem] text-[#5c574f]">
          Already registered?{" "}
          <Link
            href="/organization/auth"
            className="font-semibold text-[#141210] underline decoration-[#a34a3c] decoration-2 underline-offset-4"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
