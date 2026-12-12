import { experience, journey } from "@/content/site";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

export function Experience() {
  return (
    <Section id="experience" label="Work">
      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-16">
        <Reveal>
          <Heading title="Experience" />
          <p className="mt-6 max-w-sm text-[16px] leading-7 text-[#151515]/70">{journey}</p>
        </Reveal>
        <div>
          {experience.map((item) => (
            <Reveal key={`${item.company}-${item.start}`}>
              <article className="grid gap-2 border-t border-[#151515]/15 py-6 md:grid-cols-[1.1fr_1fr_auto] md:items-baseline">
                <p className="text-[20px] font-medium tracking-[-0.03em]">{item.company}</p>
                <p className="text-[18px] text-[#151515]/75">{item.role}</p>
                <p className="text-[16px] text-[#151515]/55 md:text-right">
                  {item.start} – {item.end}
                </p>
                <div className="md:col-span-3">
                  <p className="text-[14px] text-[#151515]/50">
                    {item.location} · {item.technologies.join(", ")}
                  </p>
                  <ul className="mt-3 grid gap-1 text-[15px] leading-6 text-[#151515]/70">
                    {item.responsibilities.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
