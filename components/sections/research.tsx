import { research } from "@/content/site";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

export function Research() {
  return (
    <Section id="research" label="Research">
      <Reveal>
        <Heading title="Research" />
        <p className="mt-6 max-w-xl text-[16px] leading-7 text-[#151515]/70">
          Papers and notes with a domain, an abstract, and a place to verify the publication.
        </p>
      </Reveal>
      <div className="mt-10">
        {research.map((paper) => (
          <Reveal key={paper.title}>
            <article className="border-t border-[#151515]/15 py-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <p className="text-[14px] text-[#151515]/50">{paper.domain}</p>
                <p className="text-[14px] text-[#151515]/50">{paper.year}</p>
              </div>
              <h3 className="mt-3 text-[clamp(1.7rem,3vw,2.6rem)] font-medium tracking-[-0.04em]">{paper.title}</h3>
              <p className="mt-4 max-w-3xl text-[16px] leading-7 text-[#151515]/70">{paper.abstract}</p>
              <p className="mt-3 text-[15px] text-[#151515]/60">{paper.venue}</p>
              <ul className="mt-5 flex flex-wrap gap-5 text-[15px] font-medium">
                {paper.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} target="_blank" rel="noreferrer">
                      {link.label} ↑
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
