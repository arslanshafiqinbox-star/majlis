"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;

    setBusy(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !json.ok) {
        setError(json.message ?? "Could not send your message.");
        return;
      }
      setSent(true);
    } catch {
      setError("Could not send your message.");
    } finally {
      setBusy(false);
    }
  }

  if (sent) {
    return (
      <p className="mt-10 border-t border-[#d9d4c8] pt-10 text-[0.98rem] text-[#141210]">
        Your message is with us. We will reply to the email you gave.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 max-w-xl border-t border-[#d9d4c8] pt-10">
      <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.16em]">
        Write to us
      </h2>
      <div className="mt-5 space-y-4">
        <label className="block">
          <span className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#8d887f]">
            Name
          </span>
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="mt-2 h-11 w-full border border-[#c9c4ba] bg-transparent px-3 text-[0.95rem] text-[#141210] outline-none focus:border-[#141210]"
          />
        </label>
        <label className="block">
          <span className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#8d887f]">
            Email
          </span>
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 h-11 w-full border border-[#c9c4ba] bg-transparent px-3 text-[0.95rem] text-[#141210] outline-none focus:border-[#141210]"
          />
        </label>
        <label className="block">
          <span className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#8d887f]">
            Message
          </span>
          <textarea
            required
            rows={5}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            className="mt-2 w-full border border-[#c9c4ba] bg-transparent px-3 py-3 text-[0.95rem] leading-relaxed text-[#141210] outline-none focus:border-[#141210]"
          />
        </label>
      </div>
      {error ? (
        <p className="mt-4 text-[0.85rem] text-[#89443d]">{error}</p>
      ) : null}
      <button
        type="submit"
        disabled={busy}
        className="mt-5 bg-[#141210] px-4 py-3 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#f2eee3] transition-opacity hover:opacity-85 disabled:opacity-50"
      >
        {busy ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
