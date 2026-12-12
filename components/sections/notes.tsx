import Link from "next/link";
import { notes } from "@/content/site";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

export function Notes() {
  const categories = [...new Set(notes.map((note) => note.category))];

  return (
    <Section id="notes" label="Notes">
      <Reveal>
        <Heading title="Notes" />
      </Reveal>
      <div className="mt-10 grid gap-12">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="text-[16px] font-medium text-[#151515]/50">{category}</h3>
            <div className="mt-4">
              {notes
                .filter((note) => note.category === category)
                .map((note) => (
                  <Reveal key={note.slug}>
                    <Link
                      href={`/notes/${note.slug}`}
                      className="flex flex-col gap-1 border-t border-[#151515]/15 py-5 sm:flex-row sm:items-baseline sm:justify-between"
                    >
                      <span>
                        <span className="block text-[20px] font-medium tracking-[-0.03em]">{note.title}</span>
                        <span className="mt-1 block text-[15px] text-[#151515]/65">{note.excerpt}</span>
                      </span>
                      <span className="text-[14px] text-[#151515]/50">{note.readingTime}</span>
                    </Link>
                  </Reveal>
                ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
