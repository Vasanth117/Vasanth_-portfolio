import { profile, skillGroups, stats } from "@/content/site";
import { SpotlightCard } from "@/components/bits/spotlight-card";
import { Heading, Section } from "@/components/layout/section";
import { Marquee } from "@/components/magic/marquee";
import { NumberTicker } from "@/components/magic/number-ticker";
import { Reveal } from "@/components/motion/reveal";

const orbitLabels = skillGroups.map((group) => group.title.split(" ")[0]);

export function Skills() {
  const tools = skillGroups.flatMap((group) => group.items);

  return (
    <Section id="skills" label="Skills">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto]">
        <Reveal>
          <Heading title="Skills" />
          <p className="max-w-xl text-sm leading-7 text-mute">
            Eight groups, the way a hiring manager scans a profile. Replace each list when your stack is final.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-4xl text-paper">
                  <NumberTicker value={stat.value} suffix={stat.suffix} />
                </dt>
                <dd className="mt-1 text-xs tracking-wide text-mute uppercase">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal>
          <SkillOrbit labels={orbitLabels} />
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {skillGroups.map((group, index) => (
          <Reveal key={group.title}>
            <SpotlightCard className="h-full p-5" delay={index * 0.35}>
              <h3 className="font-display text-lg uppercase leading-tight tracking-wide">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full border border-line px-3 py-1 text-xs text-mute">
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <div className="mt-12">
        <Marquee items={tools} />
      </div>
    </Section>
  );
}

function SkillOrbit({ labels }: { labels: string[] }) {
  return (
    <div className="relative mx-auto size-[280px] sm:size-[340px]" aria-hidden>
      <div className="theme-ring absolute inset-[18%] rounded-full border" />
      <div className="theme-ring absolute inset-[34%] rounded-full border" />
      <div className="absolute inset-[46%] grid place-items-center rounded-full bg-blob font-display text-xl text-paper">
        {profile.monogram}
      </div>
      <div className="orbit-spin absolute inset-0">
        {labels.map((label, index) => {
          const angle = (index / labels.length) * 360;
          return (
            <div
              key={label}
              className="absolute top-1/2 left-1/2"
              style={{
                transform: `rotate(${angle}deg) translateY(-7.25rem) rotate(${-angle}deg)`,
              }}
            >
              <span className="orbit-spin-reverse block rounded-lg border border-line bg-ink px-2 py-1 text-[10px] tracking-wide text-mute uppercase">
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
