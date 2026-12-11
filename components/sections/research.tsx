import { research } from "@/content/site";
import { SpotlightCard } from "@/components/bits/spotlight-card";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

export function Research() {
  return (
    <Section id="research" label="Research">
      <Reveal>
        <Heading title="Research" />
        <p className="max-w-2xl text-sm leading-7 text-mute">
          Papers and notes with a domain, an abstract, and a place to verify the publication.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-5">
        {research.map((paper, index) => (
          <Reveal key={paper.title}>
            <SpotlightCard className="p-6 md:p-8" delay={index * 0.5}>
            <article>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="text-xs tracking-[0.18em] text-mute uppercase">{paper.domain}</p>
                <p className="text-sm text-mute">{paper.year}</p>
              </div>
              <h3 className="mt-3 font-display text-3xl uppercase tracking-wide">{paper.title}</h3>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-mute">{paper.abstract}</p>
              <p className="mt-4 text-sm">
                <span className="text-mute">Publication. </span>
                {paper.venue}
              </p>
              <div className="mt-5 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
                <ul className="grid gap-1 text-sm">
                  {paper.contributions.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-3 text-sm">
                  {paper.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-line px-4 py-2 hover:bg-paper/10"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
