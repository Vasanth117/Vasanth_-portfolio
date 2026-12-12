import { skillGroups, stats } from "@/content/site";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

export function Skills() {
  return (
    <Section id="skills" label="Skills">
      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] md:gap-16">
        <Reveal>
          <Heading title="Skills" />
          <p className="mt-6 max-w-sm text-[16px] leading-7 text-[#151515]/70">
            Languages, systems, and tools I use to design backends, run infrastructure, and ship reliable workflows.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[clamp(2rem,4vw,3.2rem)] font-light tracking-[-0.04em]">
                  {stat.value}
                  {stat.suffix}
                </dt>
                <dd className="mt-1 text-[14px] text-[#151515]/55">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="grid gap-0 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title}>
              <div className="border-t border-[#151515]/15 py-6 pr-6">
                <p className="text-[13px] tracking-[0.12em] text-[#151515]/45">0{index + 1}</p>
                <h3 className="mt-2 text-[20px] font-medium tracking-[-0.03em]">{group.title}</h3>
                <p className="mt-3 text-[15px] leading-6 text-[#151515]/65">{group.items.join(" · ")}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
