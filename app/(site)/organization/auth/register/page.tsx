import { Suspense } from "react";
import OrganizationRegister from "@/components/auth/OrganizationRegister";

export const metadata = {
  title: "Register — Khirka Events",
  description: "Register your organisation and start a £10 a month subscription.",
};

export default function OrganizationRegisterPage() {
  return (
    <Suspense fallback={<main className="org-register" />}>
      <OrganizationRegister />
    </Suspense>
  );
}
