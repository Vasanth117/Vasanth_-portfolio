import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { notes } from "@/content/site";

export const instant = false;

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);
  return { title: note?.title ?? "Note" };
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = notes.find((item) => item.slug === slug);
  if (!note) notFound();

  return (
    <main className="px-5 pt-32 pb-20 md:px-8">
      <article className="mx-auto max-w-3xl">
        <p className="font-display text-sm tracking-[0.22em] text-mute uppercase">.../ {note.category} ...</p>
        <h1 className="mt-4 font-display text-5xl uppercase tracking-wide">{note.title}</h1>
        <p className="mt-3 text-sm text-mute">{note.readingTime}</p>
        <div className="mt-8 grid gap-5 text-[15px] leading-8 text-paper/90">
          {note.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Link href="/notes" className="mt-12 inline-flex text-sm text-mute hover:text-paper">
          ← All notes
        </Link>
      </article>
    </main>
  );
}
