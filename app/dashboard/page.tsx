import { Suspense } from "react";
import DashboardView from "@/components/dashboard/DashboardView";

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="org-account">
          <p className="text-[#8c857c]">Loading…</p>
        </main>
      }
    >
      <DashboardView />
    </Suspense>
  );
}
