import type { Metadata } from "next";
import { About } from "@/components/sections/about";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="pt-16">
      <About />
    </main>
  );
}
