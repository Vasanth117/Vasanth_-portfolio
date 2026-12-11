import type { Metadata } from "next";
import { Certifications } from "@/components/sections/certifications";

export const metadata: Metadata = { title: "Certifications" };

export default function CertificationsPage() {
  return (
    <main className="pt-16">
      <Certifications />
    </main>
  );
}
