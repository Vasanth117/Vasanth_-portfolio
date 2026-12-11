"use client";

import Link from "next/link";
import { useState } from "react";
import { projects, type Project } from "@/content/site";
import { SpotlightCard } from "@/components/bits/spotlight-card";
import { Heading, Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { ProjectArt } from "./project-art";

export function Projects({ layout = "grid" }: { layout?: "grid" | "carousel" }) {
  return (
    <Section id="projects" label="Projects">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-lg leading-8 text-paper">
              Featured work, with the problem, the shape of the system, and where to open it.
            </p>
            <p className="mt-3 text-sm leading-6 text-mute">
              Thumbnails are placeholders. Point each project at a real image when you have one.
            </p>
          </div>
          <Heading title="Projects" align="right" />
        </div>
      </Reveal>

      <div className="mt-8">
        {layout === "carousel" ? <Carousel items={projects} /> : <Grid items={projects} />}
      </div>
    </Section>
  );
}

function Grid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-5 lg:grid-cols-3">
      {items.map((project, index) => (
        <Reveal key={project.slug}>
          <ProjectCard project={project} index={index} featured={index === 0} />
        </Reveal>
      ))}
    </div>
  );
}

function Carousel({ items }: { items: Project[] }) {
  const [index, setIndex] = useState(0);
  const project = items[index];

  return (
    <div>
      <ProjectCard project={project} index={index} featured />
      <div className="mt-4 flex items-center justify-between">
        <p className="text-sm text-mute">
          {index + 1} / {items.length}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line"
            aria-label="Previous project"
            onClick={() => setIndex((value) => (value - 1 + items.length) % items.length)}
          >
            ←
          </button>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line"
            aria-label="Next project"
            onClick={() => setIndex((value) => (value + 1) % items.length)}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  featured,
}: {
  project: Project;
  index: number;
  featured?: boolean;
}) {
  const body = (
    <article className="p-4 sm:p-5">
      <ProjectArt name={project.name} index={index} />
      <h3 className="mt-5 font-display text-2xl uppercase tracking-wide">{project.name}</h3>
      <p className="mt-2 text-sm leading-6 text-mute">{project.overview}</p>
      <div className="mt-4 grid gap-3 text-sm leading-6">
        <p>
          <span className="text-mute">Problem. </span>
          {project.problem}
        </p>
        <p>
          <span className="text-mute">Solution. </span>
          {project.solution}
        </p>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <li key={item} className="rounded-full border border-line px-3 py-1 text-xs text-mute">
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-4 text-sm">
        <Link href={`/projects/${project.slug}`} className="underline decoration-white/30 underline-offset-4">
          Case study
        </Link>
        <a href={project.github} target="_blank" rel="noreferrer" className="text-mute hover:text-paper">
          GitHub
        </a>
        <a href={project.live} target="_blank" rel="noreferrer" className="text-mute hover:text-paper">
          Live demonstration
        </a>
      </div>
    </article>
  );

  return (
    <SpotlightCard className="h-full" delay={featured ? 0 : index * 0.4}>
      {body}
    </SpotlightCard>
  );
}
