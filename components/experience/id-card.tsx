"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutStory, profile, technologies, type TechItem } from "@/content/site";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

const ROLE = "Backend & Infrastructure Engineer";

export function IdCard() {
  const root = useRef<HTMLDivElement>(null);
  const badge = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const wrap = root.current;
    const card = badge.current;
    if (!wrap || !card) return;

    const context = gsap.context(() => {
      if (reduced) {
        gsap.set(card, { autoAlpha: 1, y: 0, rotate: 0 });
        return;
      }

      gsap.set(card, { autoAlpha: 0, y: -56, rotate: -9 });
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: wrap, start: "top 82%" },
        })
        .to(card, { autoAlpha: 1, y: 0, rotate: 0, duration: 1.1, ease: "elastic.out(1, 0.64)" })
        .to(
          card,
          {
            rotate: 1.4,
            y: 3,
            duration: 2.6,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          },
          "+=0.15",
        );
    }, wrap);

    return () => context.revert();
  }, [reduced]);

  const loop = [...technologies, ...technologies];

  return (
    <div ref={root} className="id-stage flex justify-center">
      <div ref={badge} className="id-badge relative w-[min(100%,15.25rem)] origin-[50%_-0.5rem]">
        <LanyardClip />

        <article className="relative -mt-[0.55rem] rounded-[1.05rem] border border-[#151515] bg-[#f7f6f3] px-3.5 pt-5 pb-3 shadow-[5px_10px_0_#151515]">
          <p className="text-[9px] font-medium tracking-[0.18em] text-[#151515]/50 uppercase">
            Credential
          </p>
          <h3 className="mt-1 text-[1.22rem] leading-[0.95] font-light tracking-[-0.045em] text-[#151515]">
            Backend &
            <br />
            <span className="font-bold">Infrastructure</span>
            <br />
            Engineer.
          </h3>

          <div className="mt-3 flex items-stretch gap-2">
            <div className="id-tools relative w-[2.1rem] shrink-0 self-stretch overflow-hidden border-y border-[#151515]/15">
              <ul className="id-tools-track absolute inset-x-0 top-0 flex flex-col gap-3 py-1.5">
                {loop.map((tech, index) => (
                  <li key={`${tech.name}-${index}`} className="flex justify-center">
                    <StackGlyph tech={tech} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative min-h-[12.5rem] w-full overflow-hidden border border-[#151515] bg-[#151515] pt-[125%]">
              <Image
                src="/id-portrait.jpg"
                alt={`${aboutStory.fields[0]?.value ?? "Vasanth"} — ${ROLE}`}
                fill
                unoptimized
                sizes="220px"
                className="object-cover object-[50%_12%] grayscale-[0.2] contrast-[1.05]"
              />
            </div>
          </div>

          <p className="mt-3 text-[1.15rem] leading-none font-bold tracking-[-0.04em] text-[#151515]">
            {aboutStory.fields[0]?.value ?? "Vasanth M"}
          </p>

          <div className="mt-3 flex items-end justify-between gap-2">
            <Link
              href={profile.resumeHref}
              className="group/barcode flex flex-col gap-0.5"
              aria-label="Scan or open resume"
            >
              <Barcode />
              <span className="text-[8px] tracking-[0.16em] text-[#151515]/55 uppercase group-hover/barcode:text-[#151515]">
                Scan · Resume
              </span>
            </Link>
            <p className="max-w-[7.6rem] text-right text-[10px] leading-3.5 font-medium tracking-[-0.02em] text-[#151515]/70">
              {profile.quote}
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}

function LanyardClip() {
  return (
    <div className="pointer-events-none relative z-20 mx-auto flex w-12 justify-center" aria-hidden>
      <svg viewBox="0 0 48 72" className="h-[3.35rem] w-12 overflow-visible">
        <rect x="14" y="0" width="20" height="22" rx="2.2" fill="#151515" />
        <circle cx="24" cy="16" r="3.4" fill="#f1efed" />
        <circle cx="24" cy="24" r="6.2" fill="none" stroke="#151515" strokeWidth="2.4" />
        <path d="M10 36h28l-3 24H13z" fill="#151515" />
        <path d="M15 41h18l-2 14H17z" fill="#2a2a2a" />
        <circle cx="19.5" cy="48" r="1.15" fill="#f1efed" />
        <circle cx="28.5" cy="48" r="1.15" fill="#f1efed" />
      </svg>
    </div>
  );
}

function StackGlyph({ tech }: { tech: TechItem }) {
  if (tech.mark === "grafana") {
    return (
      <svg viewBox="0 0 24 24" className="size-4 text-[#151515]" aria-hidden>
        <path
          fill="currentColor"
          d="M12 2.2A9.8 9.8 0 1 0 21.8 12 9.81 9.81 0 0 0 12 2.2zm.9 14.5h-1.8v-1.15a4.55 4.55 0 0 1-3.7-4.45 4.6 4.6 0 0 1 4.6-4.6c2.55 0 4.6 1.85 4.6 4.5 0 2.5-1.7 4.2-4 4.45v1.25zm-.9-3.1c1.65 0 2.85-1.15 2.85-2.8S13.65 8 12 8s-2.85 1.2-2.85 2.8S10.35 13.6 12 13.6z"
        />
      </svg>
    );
  }
  if (tech.mark === "wireshark") {
    return (
      <svg viewBox="0 0 24 24" className="size-4 text-[#151515]" aria-hidden>
        <path
          fill="currentColor"
          d="M2.2 13.6c2-.3 3.5-1.4 5.2-1.4 1.2 0 1.7.6 2.9.6 2 0 3-2.1 4.8-2.1 1.3 0 2.3.7 3.3 1.1 1.2-1.5 3-1.7 4.2-.5.2.2.1.7-.2.9-1 .6-1.7 1.4-1.7 2.4 0 .5.2.9.4 1.2-.8.2-1.6-.1-2.4-.5-1.1-.6-2-1.6-3.3-1.6-1.1 0-1.7.6-2.8.6-2.1 0-3.2-1.9-5-1.9-1.3 0-2.4.8-3.6.9-1.5.2-2.8 1.1-4.2 1.3.3-.7.8-1.2 1.4-1.6-.8-.5-1.2-1.2-1.2-2 .8.4 1.6.5 2.2.6z"
        />
      </svg>
    );
  }
  return (
    <i className={`${tech.icon} text-[15px] leading-none text-[#151515] not-italic`} aria-hidden />
  );
}

function Barcode() {
  const bars = [2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2, 4, 1, 2];
  return (
    <svg viewBox="0 0 120 28" className="h-5 w-[5.6rem] text-[#151515]" aria-hidden>
      {bars.map((width, index) => {
        const x = bars.slice(0, index).reduce((sum, w) => sum + w + 1, 2);
        return <rect key={index} x={x} y="0" width={width} height="28" fill="currentColor" />;
      })}
    </svg>
  );
}