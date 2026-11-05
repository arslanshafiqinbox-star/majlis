import { Suspense } from "react";
import OrganizationSignIn from "@/components/auth/OrganizationSignIn";

export const metadata = {
  title: "Sign in — Khirka Events",
  description: "Sign in to manage your organisation's gatherings and subscription.",
};

export default function OrganizationAuthPage() {
  return (
    <Suspense fallback={<main className="bg-[#f2eee3] px-4 py-24" />}>
      <OrganizationSignIn />
    </Suspense>
  );
}
