import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { IdCard } from "@/components/experience/id-card";
import { InternCarousel } from "@/components/experience/intern-carousel";

export function Experience() {
  return (
    <Section id="experience" label="Work">
      <div className="grid items-start gap-x-8 gap-y-8 md:grid-cols-[auto_minmax(0,1fr)] lg:gap-x-10">
        <div className="justify-self-center md:-translate-y-8 md:justify-self-end">
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#151515]/50 uppercase">
            02 / Work
          </p>
          <div className="mt-3 md:-translate-y-2">
            <IdCard />
          </div>
        </div>
        <Reveal className="min-w-0">
          <InternCarousel />
        </Reveal>
      </div>
    </Section>
  );
}
