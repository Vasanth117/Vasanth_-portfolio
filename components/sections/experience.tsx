import { experience, journey, milestones } from "@/content/site";
import { SpotlightCard } from "@/components/bits/spotlight-card";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function Experience() {
  return (
    <Section id="experience" label="Work — Experience">
      <Reveal>
        <div className="flex items-start justify-between gap-6">
          <p className="max-w-md text-sm leading-6 text-mute">
            Company, role, the work itself, and what it produced. Swap every line in the content file.
          </p>
          <Heading title="Work" align="right" />
        </div>
      </Reveal>

      <div className="mt-4">
        {experience.map((item) => (
          <Reveal key={`${item.company}-${item.start}`}>
            <article className="border-b border-dotted border-white/15 py-8">
              <div className="grid gap-6 md:grid-cols-[170px_220px_minmax(0,1fr)]">
                <div className="flex items-start gap-3">
                  {item.logoSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.logoSrc}
                      alt=""
                      className="size-12 rounded-xl border border-line object-cover"
                    />
                  ) : (
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-line bg-ink font-display text-sm">
                      {initials(item.company)}
                    </span>
                  )}
                  <div>
                    <p>
                      {item.start} – {item.end}
                    </p>
                    <p className="text-sm text-mute">{item.duration}</p>
                  </div>
                </div>
                <div>
                  <p className="uppercase tracking-wide">{item.company}</p>
                  <p className="text-sm text-mute">{item.location}</p>
                </div>
                <div>
                  <p>{item.role}</p>
                  <p className="mt-2 text-sm leading-6 text-mute">{item.technologies.join(", ")}</p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <Detail title="Roles and responsibilities" items={item.responsibilities} delay={0} />
                <Detail title="Technical contributions" items={item.contributions} delay={0.45} />
                <Detail title="Key accomplishments" items={item.accomplishments} delay={0.9} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="relative mt-16">
        <div aria-hidden className="pointer-events-none absolute -left-10 -top-8 size-44 rounded-full bg-blob" />
        <h3 className="relative font-display text-4xl uppercase">Journey</h3>
        <p className="relative mt-4 max-w-3xl text-sm leading-7 text-mute">{journey}</p>
      </Reveal>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {milestones.map((item, index) => (
          <Reveal key={item.title}>
            <SpotlightCard className="p-6" delay={index * 0.6}>
              <p className="font-display text-4xl">{item.year}</p>
              <p className="mt-2 text-lg">{item.title}</p>
              <p className="mt-3 text-sm leading-6 text-mute">{item.detail}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Detail({ title, items, delay }: { title: string; items: string[]; delay: number }) {
  return (
    <SpotlightCard className="p-4" delay={delay}>
      <p className="text-xs tracking-[0.16em] text-mute uppercase">{title}</p>
      <ul className="mt-2 grid gap-1.5 text-sm leading-6 text-paper/85">
        {items.map((line) => (
          <li key={line}>· {line}</li>
        ))}
      </ul>
    </SpotlightCard>
  );
}
