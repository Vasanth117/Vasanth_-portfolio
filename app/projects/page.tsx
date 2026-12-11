import type { Metadata } from "next";
import { Projects } from "@/components/sections/projects";

export const metadata: Metadata = { title: "Featured Projects" };

export default function ProjectsPage() {
  return (
    <main className="pt-16">
      <Projects />
    </main>
  );
}
