"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { profile } from "@/content/site";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { ShimmerButton } from "@/components/magic/shimmer-button";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

const HeroScene = dynamic(() => import("./hero-scene"), { ssr: false });

const socials = [
  { href: profile.github, label: "GitHub", icon: GitHubIcon, external: true },
  { href: profile.linkedin, label: "LinkedIn", icon: LinkedInIcon, external: true },
  { href: `mailto:${profile.email}`, label: "Email", icon: MailIcon, external: false },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = root.current;
    if (!node || reduced) return;

    const context = gsap.context(() => {
      gsap.from("[data-char]", {
        y: "110%",
        opacity: 0,
        stagger: 0.035,
        duration: 0.75,
        ease: "power4.out",
        delay: 0.15,
      });
      gsap.from("[data-rise]", {
        y: 22,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.45,
      });
    }, node);

    return () => context.revert();
  }, [reduced]);

  return (
    <section ref={root} className="relative isolate min-h-[100svh] overflow-hidden px-5 pt-28 pb-12 md:px-8">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_70%,rgba(7,7,7,0.28)_100%)]" />
        <div className="theme-ring ring-spin absolute -left-24 top-8 size-[420px] rounded-full border border-dashed" />
        <div className="theme-ring ring-spin-reverse absolute -right-10 -bottom-16 size-[340px] rounded-full border border-dashed" />
      </div>
      {!reduced ? (
        <div className="pointer-events-none absolute top-16 right-0 bottom-4 z-0 hidden w-[44vw] xl:block">
          <HeroScene />
        </div>
      ) : null}

      <div className="relative z-20 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[auto_minmax(240px,360px)_minmax(280px,1fr)] lg:gap-8 xl:mx-0 xl:max-w-[52vw] xl:grid-cols-[auto_minmax(200px,280px)_minmax(220px,1fr)] xl:gap-6">
        <div data-rise className="relative z-20 order-2 hidden flex-row items-center gap-4 lg:order-none lg:flex">
          <p className="font-display text-[11px] tracking-[0.32em] text-mute uppercase [writing-mode:vertical-rl] rotate-180">
            {profile.roleLine}
          </p>
          <p className="font-display text-5xl tracking-[0.18em] text-paper uppercase [writing-mode:vertical-rl] rotate-180">
            {profile.roleWord}
          </p>
        </div>

        <div data-rise className="relative z-20 order-3 mx-auto w-full max-w-[320px] lg:order-none lg:max-w-[380px]">
          <Portrait />
        </div>

        <div className="relative order-1 lg:order-none lg:pl-4">
          <p data-rise className="mb-3 font-display text-sm tracking-[0.28em] text-mute uppercase lg:hidden">
            {profile.role}
          </p>
          <p className="overflow-hidden font-display text-5xl text-mute sm:text-6xl">
            <SplitText text={profile.firstName} />
          </p>
          <h1 className="overflow-hidden font-display text-7xl leading-[0.9] tracking-wide text-paper uppercase sm:text-8xl xl:text-7xl">
            <SplitText text={profile.lastName} />
          </h1>
          <span data-rise className="mt-5 block h-px w-16 origin-left bg-paper/80" />
          <p data-rise className="mt-5 max-w-md text-[15px] leading-relaxed text-mute">
            {profile.statement}
          </p>
          <div data-rise className="mt-7 flex flex-wrap gap-3">
            <ShimmerButton href="/projects">View Projects</ShimmerButton>
            <Link
              href={profile.resumeHref}
              className="inline-flex items-center rounded-full border border-line px-5 py-2.5 text-sm text-paper transition hover:bg-paper/10"
            >
              Download Resume
            </Link>
          </div>
          <ul data-rise className="mt-8 flex gap-3">
            {socials.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  aria-label={item.label}
                  className="grid size-11 place-items-center rounded-xl border border-line bg-ink text-paper transition hover:bg-paper/10"
                  {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  <item.icon />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function SplitText({ text }: { text: string }) {
  return (
    <span className="inline-block" aria-label={text}>
      {text.split("").map((char, index) => (
        <span key={`${char}-${index}`} data-char className="inline-block">
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </span>
  );
}

function Portrait() {
  return (
    <div className="card-float relative aspect-[4/5] overflow-hidden rounded-[28px] border border-line bg-ink shadow-[0_24px_60px_var(--shadow)]">
      {profile.photo ? (
        // Portrait is a local public file the owner drops in later.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={profile.photo} alt="" className="size-full object-cover grayscale" />
      ) : (
        <div className="flex size-full flex-col items-center justify-center bg-card">
          <span className="font-display text-7xl tracking-widest text-paper/80">{profile.monogram}</span>
          <span className="mt-3 text-xs tracking-[0.22em] text-mute uppercase">Photograph</span>
        </div>
      )}
      <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-line bg-void/75 p-3 backdrop-blur-md">
        <p className="text-sm leading-relaxed text-paper/90">“{profile.quote}”</p>
        <div className="mt-3 flex gap-1.5" aria-hidden>
          {Array.from({ length: 6 }).map((_, index) => (
            <span
              key={index}
              className="size-6 rounded-full border border-line bg-paper/15"
              style={{ opacity: 1 - index * 0.12 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
