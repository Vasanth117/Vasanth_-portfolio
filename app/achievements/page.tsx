import type { Metadata } from "next";
import { Achievements } from "@/components/sections/achievements";

export const metadata: Metadata = { title: "Achievements & Leadership" };

export default function AchievementsPage() {
  return (
    <main className="pt-16">
      <Achievements />
    </main>
  );
}
