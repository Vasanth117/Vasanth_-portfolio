import Link from "next/link";
import { notes } from "@/content/site";
import { SpotlightCard } from "@/components/bits/spotlight-card";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

export function Notes() {
  const categories = [...new Set(notes.map((note) => note.category))];

  return (
    <Section id="notes" label="Notes">
      <Reveal>
        <Heading title="Notes" />
        <p className="max-w-2xl text-sm leading-7 text-mute">
          A shelf for tutorials and technical writing. Each card opens a page you can fill in later.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-10">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="font-display text-sm tracking-[0.18em] text-mute uppercase">{category}</h3>
            <div className="mt-4 grid gap-3">
              {notes
                .filter((note) => note.category === category)
                .map((note, index) => (
                  <Reveal key={note.slug}>
                    <SpotlightCard delay={index * 0.25}>
                    <Link
                      href={`/notes/${note.slug}`}
                      className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <span>
                        <span className="block text-lg">{note.title}</span>
                        <span className="mt-1 block text-sm text-mute">{note.excerpt}</span>
                      </span>
                      <span className="text-xs tracking-wide text-mute uppercase">{note.readingTime}</span>
                    </Link>
                    </SpotlightCard>
                  </Reveal>
                ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
