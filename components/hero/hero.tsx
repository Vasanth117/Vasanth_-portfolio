"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { profile } from "@/content/site";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

/** Sized so “Nothing scales” fits the right column and the whole block fits under the header */
const display =
  "text-[clamp(2.35rem,6.8vw,6.75rem)] leading-[0.95] tracking-[-0.055em]";

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = root.current;
    if (!node) return;

    const context = gsap.context(() => {
      if (reduced) {
        gsap.set("[data-veil]", { autoAlpha: 0 });
        gsap.set("[data-fade]", { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.set("[data-fade]", { autoAlpha: 0, y: 16 });
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .to("[data-veil]", { autoAlpha: 0, duration: 0.55, ease: "power2.inOut" }, 1.1)
        .to("[data-fade]", { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.1 }, 2.3);
    }, node);

    return () => context.revert();
  }, [reduced]);

  const nameLine = `I'm ${profile.firstName || "Vasanth"}`;

  return (
    <section ref={root} className="relative isolate">
      <div
        data-veil
        className="pointer-events-none absolute inset-0 z-30 bg-[#f1efed]"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pb-10 md:px-14 md:pb-12">
        <h1 className="sr-only">
          {nameLine}. {profile.heroHeadlineBold} {profile.heroHeadlineLight}
        </h1>

        <div className="hero-clip-tight mt-6 md:mt-8">
          <p
            data-display
            className={`hero-line flex items-center gap-[0.1em] font-light text-[#151515] md:pl-[8%] ${display}`}
            style={{ animationDelay: "1.05s" }}
          >
            <HeroStar />
            <span>{nameLine}</span>
          </p>
        </div>

        {/* Two columns: bio stays readable, headline stays on the right */}
        <div className="mt-4 grid grid-cols-1 items-center gap-y-6 md:mt-5 md:grid-cols-[minmax(0,38%)_minmax(0,1fr)] md:gap-x-8">
          <p
            data-fade
            className="hero-fade max-w-[28rem] text-[17px] leading-[1.5] font-medium tracking-[-0.03em] text-[#151515] md:max-w-none md:pl-[8%] md:text-[20px] md:leading-[1.5]"
          >
            {profile.summary}
          </p>

          <div className={`hero-clip-tight min-w-0 md:justify-self-end ${display}`}>
            <p
              data-display
              className="hero-line font-bold whitespace-nowrap text-[#151515]"
              style={{ animationDelay: "1.25s" }}
            >
              {profile.heroHeadlineBold}
            </p>
          </div>
        </div>

        <div className="hero-clip-tight mt-2 md:mt-3">
          <p
            data-display
            className={`hero-line text-center font-light text-[#151515] ${display}`}
            style={{ animationDelay: "1.45s" }}
          >
            {profile.heroHeadlineLight}
          </p>
        </div>
      </div>
    </section>
  );
}

function HeroStar() {
  return (
    <svg
      viewBox="0 0 32 32"
      className="mt-[0.06em] size-[0.72em] shrink-0 text-[#151515]"
      aria-hidden
    >
      <path
        fill="currentColor"
        d="M15.15 2h1.7l1.05 11.1L29 14.15v1.7l-11.1 1.05L16.85 30h-1.7l-1.05-11.1L3 15.85v-1.7l11.1-1.05L15.15 2z"
      />
      <path
        fill="currentColor"
        d="m24.2 4.95 1.2 1.2-8.35 9.85 8.35 9.85-1.2 1.2-9.85-8.35-9.85 8.35-1.2-1.2 8.35-9.85-8.35-9.85 1.2-1.2 9.85 8.35z"
      />
    </svg>
  );
}