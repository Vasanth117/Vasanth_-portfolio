import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/site";
import { ProjectArt } from "@/components/sections/project-art";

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

  return (
    <main className="px-5 pt-32 pb-20 md:px-8">
      <article className="mx-auto max-w-6xl">
        <p className="font-display text-sm tracking-[0.22em] text-mute uppercase">.../ Project ...</p>
        <div className="mt-6 grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <ProjectArt name={project.name} index={index} />
          <div>
            <h1 className="font-display text-5xl uppercase tracking-wide md:text-6xl">{project.name}</h1>
            <p className="mt-4 text-[15px] leading-7 text-mute">{project.overview}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line px-4 py-2 hover:bg-paper/10"
              >
                GitHub
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-paper px-4 py-2 text-ink"
              >
                Live demonstration
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <section>
            <h2 className="font-display text-2xl uppercase">Problem</h2>
            <p className="mt-3 text-sm leading-7 text-mute">{project.problem}</p>
          </section>
          <section>
            <h2 className="font-display text-2xl uppercase">Solution</h2>
            <p className="mt-3 text-sm leading-7 text-mute">{project.solution}</p>
          </section>
        </div>

        <section className="mt-12">
          <h2 className="font-display text-2xl uppercase">Architecture</h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-3">
            {project.architecture.map((layer, layerIndex) => (
              <li key={layer} className="rounded-2xl border border-line bg-card p-5">
                <p className="text-xs tracking-[0.16em] text-mute uppercase">0{layerIndex + 1}</p>
                <p className="mt-2 text-lg">{layer}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl uppercase">Technology stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="rounded-full border border-line px-4 py-2 text-sm text-mute">
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-2xl uppercase">Key features</h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {project.features.map((feature) => (
              <li key={feature} className="rounded-2xl border border-line px-4 py-3">
                {feature}
              </li>
            ))}
          </ul>
        </section>

        <Link href="/projects" className="mt-12 inline-flex text-sm text-mute hover:text-paper">
          ← All projects
        </Link>
      </article>
    </main>
  );
}
