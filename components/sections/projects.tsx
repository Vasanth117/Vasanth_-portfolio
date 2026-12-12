import Link from "next/link";
import { projects } from "@/content/site";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";

export function Projects({ layout: _layout = "grid" }: { layout?: "grid" | "carousel" }) {
  return (
    <Section id="projects" label="Projects">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Heading title="Selected Work" />
          <p className="max-w-sm text-[16px] leading-7 text-[#151515]/70">2016 – Today</p>
        </div>
      </Reveal>
      <div className="mt-10">
        {projects.map((project) => (
          <Reveal key={project.slug}>
            <article className="grid gap-4 border-t border-[#151515]/15 py-8 md:grid-cols-[minmax(0,0.34fr)_minmax(0,1fr)_auto] md:items-baseline">
              <h3 className="text-[clamp(1.6rem,3vw,2.4rem)] font-medium tracking-[-0.04em]">{project.name}</h3>
              <p className="max-w-xl text-[16px] leading-7 text-[#151515]/70">{project.overview}</p>
              <p className="text-[14px] text-[#151515]/50 md:text-right">{project.stack[0]}</p>
              <div className="flex flex-wrap gap-5 text-[15px] font-medium md:col-span-3">
                <Link href={`/projects/${project.slug}`} className="underline decoration-[#151515]/25 underline-offset-4">
                  Case study ↑
                </Link>
                <a href={project.github} target="_blank" rel="noreferrer">
                  GitHub ↑
                </a>
                <a href={project.live} target="_blank" rel="noreferrer">
                  Live ↑
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
