import {
  education,
  interests,
  profile,
  specializations,
} from "@/content/site";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/bits/spotlight-card";

const facts = [
  ["Name", `${profile.firstName} ${profile.lastName}`],
  ["Location", profile.location],
  ["Nationality", profile.nationality],
  ["Languages", profile.languages],
  ["Availability", profile.availability],
  ["Email", profile.email],
];

export function About() {
  return (
    <Section id="about" label="About">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <Reveal>
          <Heading title="About" />
          <p className="max-w-xl text-[15px] leading-7 text-mute">{profile.summary}</p>
          <dl className="mt-8 grid gap-3 text-sm">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[120px_1fr] gap-3 border-b border-dotted border-white/15 pb-3">
                <dt className="text-mute">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="grid gap-8">
          <Reveal delay={0.05}>
            <h3 className="font-display text-2xl uppercase tracking-wide">Education</h3>
            <ul className="mt-4 grid gap-4">
              {education.map((item, index) => (
                <li key={item.school}>
                  <SpotlightCard className="p-5" delay={index * 0.8}>
                  <p className="text-xs tracking-[0.16em] text-mute uppercase">{item.years}</p>
                  <p className="mt-2 text-lg">{item.credential}</p>
                  <p className="text-sm text-mute">{item.school}</p>
                  <p className="mt-3 text-sm leading-6 text-mute">{item.detail}</p>
                  </SpotlightCard>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="font-display text-2xl uppercase tracking-wide">Career objective</h3>
            <p className="mt-3 max-w-xl text-sm leading-7 text-mute">{profile.objective}</p>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-14">
        <h3 className="font-display text-2xl uppercase tracking-wide">Areas of specialization</h3>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {specializations.map((item, index) => (
            <SpotlightCard key={item.title} className="p-5" delay={index * 0.45}>
              <p className="font-display text-lg uppercase tracking-wide">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-mute">{item.detail}</p>
            </SpotlightCard>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <h3 className="font-display text-2xl uppercase tracking-wide">Technical interests</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {interests.map((item) => (
            <li key={item} className="rounded-full border border-line px-4 py-2 text-sm text-mute">
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
