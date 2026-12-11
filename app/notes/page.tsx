import type { Metadata } from "next";
import { Notes } from "@/components/sections/notes";

export const metadata: Metadata = { title: "Technical Notes" };

export default function NotesPage() {
  return (
    <main className="pt-16">
      <Notes />
    </main>
  );
}
