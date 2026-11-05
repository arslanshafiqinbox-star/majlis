"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { isAdminSignedIn } from "@/lib/admin-session";

type Subscriber = {
  id: string;
  email: string;
  subscribedAt: string;
};

function formatWhen(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function AdminNewsletterView() {
  const router = useRouter();
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!isAdminSignedIn()) {
      router.replace("/admin");
      return;
    }

    fetch("/api/admin/newsletter")
      .then(async (res) => {
        const json = (await res.json()) as {
          ok?: boolean;
          subscribers?: Subscriber[];
          message?: string;
        };
        if (!res.ok || !json.ok) {
          throw new Error(json.message ?? "Could not load subscribers.");
        }
        setSubscribers(json.subscribers ?? []);
        setReady(true);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : "Could not load subscribers.");
        setReady(true);
      });
  }, [router]);

  if (!ready && !error) {
    return (
      <main className="bg-white px-6 py-20">
        <p className="text-[#8c857c]">Loading…</p>
      </main>
    );
  }

  return (
    <main className="bg-white px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
      <div className="mx-auto w-full max-w-7xl">
        <p className="flex items-center gap-3 text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[#a6342a]">
          <span className="h-px w-5 bg-[#a6342a]" />
          Admin
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-[2rem] leading-none tracking-[-0.03em] text-[#1c2118]">
          Newsletter
        </h1>
        <p className="mt-2 text-[0.85rem] text-[#6b6560]">
          {subscribers.length}{" "}
          {subscribers.length === 1 ? "subscriber" : "subscribers"}
        </p>

        {error ? (
          <p className="mt-8 text-[0.85rem] text-[#b8573a]">{error}</p>
        ) : subscribers.length === 0 ? (
          <p className="mt-8 text-[0.85rem] text-[#8c857c]">No subscribers yet.</p>
        ) : (
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-left text-[0.85rem]">
              <thead>
                <tr className="border-b border-[#ece7e0] text-[0.6rem] font-medium uppercase tracking-[0.14em] text-[#8c857c]">
                  <th className="pb-2 pr-4 font-medium">Email</th>
                  <th className="pb-2 font-medium">Subscribed</th>
                </tr>
              </thead>
              <tbody>
                {subscribers.map((person) => (
                  <tr
                    key={person.id}
                    className="border-b border-[#f2eee8] text-[#1c2118]"
                  >
                    <td className="py-2.5 pr-4 break-all">{person.email}</td>
                    <td className="whitespace-nowrap py-2.5 text-[#6b6560]">
                      {formatWhen(person.subscribedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
