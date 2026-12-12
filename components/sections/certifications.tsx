import { certifications } from "@/content/site";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

export function Certifications() {
  return (
    <Section id="certifications" label="Certificates">
      <Reveal>
        <Heading title="Certificates" />
      </Reveal>
      <div className="mt-10">
        {certifications.map((item) => (
          <Reveal key={item.title}>
            <article className="grid gap-2 border-t border-[#151515]/15 py-7 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)_auto] md:items-baseline">
              <h3 className="text-[22px] font-medium tracking-[-0.03em]">{item.title}</h3>
              <p className="text-[16px] text-[#151515]/70">
                {item.issuer} · {item.date}
              </p>
              <a
                href={item.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[15px] font-medium underline decoration-[#151515]/25 underline-offset-4 md:text-right"
              >
                Verify ↑
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
