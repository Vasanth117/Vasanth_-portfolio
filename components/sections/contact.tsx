import Link from "next/link";
import { fullName, profile } from "@/content/site";
import { SpotlightCard } from "@/components/bits/spotlight-card";
import { Heading, Section } from "@/components/layout/section";
import { Mark } from "@/components/layout/mark";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "./contact-form";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "LinkedIn", value: "Profile", href: profile.linkedin },
  { label: "GitHub", value: "Profile", href: profile.github },
];

export function Contact() {
  return (
    <Section id="contact" label="Contact">
      <Reveal>
        <SpotlightCard className="bg-ink p-6 md:p-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div>
              <Mark />
              <Heading title="Contact" />
              <p className="font-display text-3xl leading-tight uppercase md:text-4xl">
                I am eager to connect with you and hear your thoughts.
              </p>
              <p className="mt-4 max-w-md text-sm leading-7 text-mute">
                {fullName()} — {profile.role}. Write directly, or use the form. It opens your mail app with the note filled in.
              </p>
              <Link
                href={profile.resumeHref}
                className="mt-6 inline-flex rounded-full border border-line px-5 py-2.5 text-sm"
              >
                Download Resume
              </Link>
            </div>
            <ContactForm />
          </div>

          <div className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                className="text-sm"
                {...(channel.href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                <span className="block text-mute">{channel.label}</span>
                <span className="mt-1 block hover:underline">{channel.value}</span>
              </a>
            ))}
          </div>
        </SpotlightCard>
      </Reveal>
    </Section>
  );
}
