import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";

export const instant = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return { title: project?.name ?? "Project" };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="px-6 py-12 md:px-14 md:py-16">
      <article className="mx-auto max-w-[1440px]">
        <p className="text-[16px] text-[#151515]/50">Selected work</p>
        <h1 className="mt-4 text-[clamp(3rem,8vw,7rem)] leading-[0.95] font-light tracking-[-0.05em]">{project.name}</h1>
        <p className="mt-6 max-w-2xl text-[clamp(1.1rem,1.8vw,1.65rem)] leading-[1.35] font-medium">{project.overview}</p>
        <div className="mt-8 flex flex-wrap gap-6 text-[16px] font-medium">
          <a href={project.github} target="_blank" rel="noreferrer">
            GitHub ↑
          </a>
          <a href={project.live} target="_blank" rel="noreferrer">
            Live website ↑
          </a>
        </div>

        <dl className="mt-12 max-w-xl">
          {[
            ["Role", project.stack.join(", ")],
            ["Problem", project.problem],
            ["Solution", project.solution],
          ].map(([label, value]) => (
            <div key={label} className="grid gap-2 border-t border-[#151515]/15 py-4 md:grid-cols-[140px_1fr]">
              <dt className="text-[14px] text-[#151515]/50">{label}</dt>
              <dd className="text-[16px] leading-7">{value}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-12 border-t border-[#151515]/15 pt-8">
          <h2 className="text-[22px] font-medium tracking-[-0.03em]">Architecture</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {project.architecture.map((layer, layerIndex) => (
              <li key={layer} className="border-t border-[#151515]/15 pt-4">
                <p className="text-[13px] tracking-[0.12em] text-[#151515]/45">0{layerIndex + 1}</p>
                <p className="mt-2 text-[18px] font-medium">{layer}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12 border-t border-[#151515]/15 pt-8">
          <h2 className="text-[22px] font-medium tracking-[-0.03em]">Features</h2>
          <ul className="mt-4 grid gap-2 text-[16px] leading-7 text-[#151515]/75">
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>

        <div className="mt-16 flex flex-wrap justify-between gap-4 border-t border-[#151515]/15 pt-8 text-[18px] font-medium">
          <Link href="/#projects">← All projects</Link>
          <Link href={`/projects/${next.slug}`}>Next project ↑</Link>
        </div>
      </article>
    </main>
  );
}
