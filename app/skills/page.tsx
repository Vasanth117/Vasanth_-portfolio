import type { Metadata } from "next";
import { Skills } from "@/components/sections/skills";

export const metadata: Metadata = { title: "Technical Skills" };

export default function SkillsPage() {
  return (
    <main className="pt-16">
      <Skills />
    </main>
  );
}
