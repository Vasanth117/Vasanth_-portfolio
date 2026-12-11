import type { Metadata } from "next";
import { Research } from "@/components/sections/research";

export const metadata: Metadata = { title: "Research & Publications" };

export default function ResearchPage() {
  return (
    <main className="pt-16">
      <Research />
    </main>
  );
}
