import { fullName, profile } from "@/content/site";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { ContactForm } from "./contact-form";

export function Contact() {
  return (
    <Section id="contact" label="Contact">
      <Reveal>
        <Heading title="Contact" />
        <p className="mt-6 max-w-2xl text-[clamp(1.2rem,2.2vw,2rem)] leading-[1.3] font-medium tracking-[-0.03em]">
          I&apos;m looking forward to hearing from you.
        </p>
        <p className="mt-4 max-w-xl text-[16px] leading-7 text-[#151515]/70">
          {fullName()} — {profile.role}. Write directly, or use the form.
        </p>
        <a href={`mailto:${profile.email}`} className="mt-6 inline-block text-[clamp(1.4rem,3vw,2.4rem)] font-light tracking-[-0.04em] underline decoration-[#151515]/20 underline-offset-4">
          {profile.email} ↑
        </a>
      </Reveal>
      <Reveal className="mt-12 max-w-xl" delay={0.08}>
        <ContactForm />
      </Reveal>
    </Section>
  );
}
