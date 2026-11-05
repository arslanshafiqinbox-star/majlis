import type { Metadata } from "next";
import TopBar from "@/components/TopBar";

export const metadata: Metadata = {
  title: "Organisation account — Khirka Events",
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="org-account-shell">
      <TopBar />
      <div className="flex-1">{children}</div>
    </div>
  );
}
