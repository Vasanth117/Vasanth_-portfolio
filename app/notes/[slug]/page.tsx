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
    <main className="px-6 py-12 md:px-14 md:py-16">
      <article className="mx-auto max-w-[840px]">
        <p className="text-[16px] text-[#151515]/50">{note.category}</p>
        <h1 className="mt-4 text-[clamp(2.6rem,6vw,5rem)] leading-[0.95] font-light tracking-[-0.05em]">{note.title}</h1>
        <p className="mt-4 text-[15px] text-[#151515]/55">{note.readingTime}</p>
        <div className="mt-10 grid gap-5 text-[17px] leading-8 text-[#151515]/85">
          {note.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Link href="/#notes" className="mt-14 inline-flex text-[16px] font-medium">
          ← All notes
        </Link>
      </article>
    </main>
  );
}
