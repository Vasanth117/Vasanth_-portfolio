import { achievements } from "@/content/site";
import { SpotlightCard } from "@/components/bits/spotlight-card";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

export function Achievements() {
  return (
    <Section id="achievements" label="Achievements">
      <Reveal>
        <Heading title="Achievements" />
        <p className="max-w-2xl text-sm leading-7 text-mute">
          Hackathons, the entrepreneurship challenge, college roles, competitions, and events you organized.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {achievements.map((item, index) => (
          <Reveal key={item.title}>
            <SpotlightCard className="h-full p-6" delay={index * 0.4}>
              <p className="text-xs tracking-[0.16em] text-mute uppercase">{item.category}</p>
              <div className="mt-3 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl uppercase tracking-wide">{item.title}</h3>
                <p className="text-sm text-mute">{item.year}</p>
              </div>
              <p className="mt-3 text-sm leading-6 text-mute">{item.detail}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
