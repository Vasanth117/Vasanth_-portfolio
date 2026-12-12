import { achievements } from "@/content/site";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

export function Achievements() {
  return (
    <Section id="achievements" label="Achievements">
      <Reveal>
        <Heading title="Achievements" />
      </Reveal>
      <div className="mt-10">
        {achievements.map((item) => (
          <Reveal key={item.title}>
            <article className="grid gap-2 border-t border-[#151515]/15 py-7 md:grid-cols-[minmax(0,0.28fr)_minmax(0,1fr)_auto] md:items-baseline">
              <p className="text-[14px] text-[#151515]/50">{item.category}</p>
              <div>
                <h3 className="text-[22px] font-medium tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-2 text-[15px] leading-6 text-[#151515]/70">{item.detail}</p>
              </div>
              <p className="text-[16px] text-[#151515]/50 md:text-right">{item.year}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
