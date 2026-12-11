import { certifications } from "@/content/site";
import { SpotlightCard } from "@/components/bits/spotlight-card";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

export function Certifications() {
  return (
    <Section id="certifications" label="Certifications">
      <Reveal>
        <Heading title="Certificates" />
        <p className="max-w-2xl text-sm leading-7 text-mute">
          Title, issuer, date, and a link that verifies the credential. The white cards are previews until you add scans.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {certifications.map((item, index) => (
          <Reveal key={item.title}>
            <SpotlightCard className="h-full p-3" delay={index * 0.45}>
            <article className="flex h-full flex-col">
              <div className="flex min-h-64 flex-1 flex-col justify-between rounded-2xl bg-[#f5f5f5] p-5 text-[#121212]">
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#121212]/60">Certificate</p>
                  <p className="mt-4 font-display text-2xl uppercase leading-tight">{item.title}</p>
                </div>
                <div>
                  <div className="mb-4 ml-auto grid size-12 place-items-center rounded-full border border-[#121212]/20 text-[10px] tracking-widest">
                    SEAL
                  </div>
                  <p className="text-sm">{item.issuer}</p>
                  <p className="text-xs text-[#121212]/60">{item.date}</p>
                </div>
              </div>
              <div className="px-2 pt-4 pb-2 text-sm">
                <p className="text-mute">Credential {item.credentialId}</p>
                <a
                  href={item.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex text-paper underline decoration-white/30 underline-offset-4"
                >
                  Verify credential
                </a>
              </div>
            </article>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
