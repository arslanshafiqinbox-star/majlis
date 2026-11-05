import { Suspense } from "react";
import OrganizationPaySuccess from "@/components/auth/OrganizationPaySuccess";

export const metadata = {
  title: "Subscription started — Khirka Events",
  description: "Your organisation subscription is confirmed.",
};

export default function OrganizationSuccessPage() {
  return (
    <Suspense fallback={<main className="org-register" />}>
      <OrganizationPaySuccess />
    </Suspense>
  );
}
