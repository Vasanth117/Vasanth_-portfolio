import type { Metadata } from "next";
import { Experience } from "@/components/sections/experience";

export const metadata: Metadata = { title: "Work Experience" };

export default function ExperiencePage() {
  return (
    <main className="pt-16">
      <Experience />
    </main>
  );
}
