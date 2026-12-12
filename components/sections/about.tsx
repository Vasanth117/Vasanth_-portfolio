"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutStory, technologies, type TechItem } from "@/content/site";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const stack = useRef<HTMLUListElement>(null);
  const questions = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const stackNode = stack.current;
    const questionNode = questions.current;
    const ctx = gsap.context(() => {
      if (questionNode) {
        gsap.from(questionNode.querySelectorAll("[data-q]"), {
          y: 16,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: "power3.out",
          scrollTrigger: { trigger: questionNode, start: "top 88%" },
        });
      }
      if (stackNode) {
        const tiles = stackNode.querySelectorAll("[data-tech]");
        gsap.set(tiles, { autoAlpha: 0, y: 14 });
        gsap.to(tiles, {
          y: 0,
          autoAlpha: 1,
          duration: 0.45,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: stackNode, start: "top 88%", once: true },
        });
      }
    });
    return () => ctx.revert();
  }, [reduced]);

  return (
    <Section id="about" label="About" className="!pt-8 md:!pt-12">
      <div className="flex items-start justify-between gap-6">
        <p className="text-[11px] font-medium tracking-[0.2em] text-[#151515]/55 uppercase">
          {aboutStory.kicker}
        </p>
        <p className="text-right text-[11px] leading-4 font-medium tracking-[0.18em] text-[#151515]/55 uppercase">
          {aboutStory.status[0]}
          <br />
          {aboutStory.status[1]}
        </p>
      </div>

      <h2 className="mt-8 max-w-[12em] text-[clamp(2.75rem,5.6vw,5.35rem)] leading-[0.92] font-light tracking-[-0.05em] text-[#151515]">
        {aboutStory.headline[0]}
        <br />
        {aboutStory.headline[1]}
      </h2>

      <div className="mt-10 grid items-start gap-10 border-t border-[#151515]/15 pt-8 lg:mt-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8 lg:pt-10 xl:gap-12">
        <Reveal>
          <div className="lg:pr-6 lg:pt-2">
            <p className="text-[11px] font-medium tracking-[0.2em] text-[#151515]/50 uppercase">
              {aboutStory.curiosityLabel}
            </p>
            <p className="mt-5 max-w-[12em] text-[clamp(1.85rem,3vw,3.15rem)] leading-[1.05] font-light tracking-[-0.045em] text-balance text-[#151515]">
              {aboutStory.curiosityTitle}
            </p>
            <div className="mt-8 max-w-[38rem] space-y-5 text-[15.5px] leading-7 text-[#151515]/70">
              {aboutStory.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 border-t border-[#151515]/15 pt-6">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#151515]/50 uppercase">
                {aboutStory.questionsLabel}
              </p>
              <ol ref={questions} className="mt-4">
                {aboutStory.questions.map((question, index) => {
                  const text = question.replace(/\?$/, "");
                  return (
                    <li
                      data-q
                      key={question}
                      className="grid grid-cols-[2.4rem_minmax(0,1fr)_auto] items-baseline gap-3 border-b border-[#151515]/12 py-4"
                    >
                      <span className="text-[13px] font-medium text-[#151515]/45 tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[16px] leading-snug font-medium tracking-[-0.02em] text-[#151515]">
                        {text}
                      </span>
                      <span className="text-[18px] font-light text-[#151515]/35">?</span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <article className="border border-[#151515]/20 bg-[#f1efed] px-5 py-6 sm:px-7 sm:py-8 lg:px-8">
            <header className="flex items-center justify-between gap-4 text-[11px] font-medium tracking-[0.16em] text-[#151515]/45 uppercase">
              <p>{aboutStory.profileLabel}</p>
              <p>{aboutStory.profileMeta}</p>
            </header>

            <dl className="mt-6">
              {aboutStory.fields.map((field, index) => (
                <div
                  key={field.label}
                  className="grid grid-cols-[2.4rem_5.6rem_minmax(0,1fr)] items-baseline gap-x-3 border-b border-[#151515]/12 py-4 sm:grid-cols-[2.6rem_6.75rem_minmax(0,1fr)]"
                >
                  <dt className="text-[12px] font-medium tracking-[0.14em] text-[#151515]/40 tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </dt>
                  <dt className="text-[12px] font-medium tracking-[0.14em] text-[#151515]/40 uppercase">
                    {field.label}
                  </dt>
                  <dd className="text-[16px] leading-snug font-medium tracking-[-0.02em] text-[#151515]">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 text-[11px] font-medium tracking-[0.16em] text-[#151515]/45 uppercase">
              {aboutStory.stackLabel}
            </p>
            <ul ref={stack} className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {technologies.map((tech) => (
                <li key={tech.name} data-tech>
                  <TechCard tech={tech} />
                </li>
              ))}
            </ul>

            <p className="mt-6 flex items-center justify-center gap-2 text-[11px] font-medium tracking-[0.16em] text-[#151515]/55 uppercase">
              <span className="about-pulse size-1.5 rounded-full bg-[#151515]" aria-hidden />
              {aboutStory.footnote}
            </p>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}

function TechCard({ tech }: { tech: TechItem }) {
  return (
    <div className="tech-card group flex h-full min-h-[96px] flex-col items-center justify-center border border-[#151515]/12 bg-[#f1efed] px-2 py-3 text-center transition-[border-color,transform] duration-300 ease-out hover:-translate-y-1 hover:border-[#151515]">
      {tech.mark ? (
        <ToolMark mark={tech.mark} />
      ) : tech.icon ? (
        <i
          className={`${tech.icon} text-[28px] leading-none text-[#151515] not-italic transition-transform duration-300 ease-out group-hover:scale-125 group-hover:-rotate-6`}
          aria-hidden
        />
      ) : null}
      <span className="mt-2 text-[11px] leading-tight font-medium tracking-[-0.01em] text-[#151515]/70">
        {tech.name}
      </span>
    </div>
  );
}

function ToolMark({ mark }: { mark: TechItem["mark"] }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-7 text-[#151515] transition-transform duration-300 ease-out group-hover:scale-125 group-hover:-rotate-6"
      aria-hidden
    >
      {mark === "grafana" ? (
        <path
          fill="currentColor"
          d="M12 2.2A9.8 9.8 0 1 0 21.8 12 9.81 9.81 0 0 0 12 2.2zm.9 14.5h-1.8v-1.15a4.55 4.55 0 0 1-3.7-4.45 4.6 4.6 0 0 1 4.6-4.6c2.55 0 4.6 1.85 4.6 4.5 0 2.5-1.7 4.2-4 4.45v1.25zm-.9-3.1c1.65 0 2.85-1.15 2.85-2.8S13.65 8 12 8s-2.85 1.2-2.85 2.8S10.35 13.6 12 13.6z"
        />
      ) : mark === "wireshark" ? (
        <>
          <path
            fill="currentColor"
            d="M2.2 13.6c2-.3 3.5-1.4 5.2-1.4 1.2 0 1.7.6 2.9.6 2 0 3-2.1 4.8-2.1 1.3 0 2.3.7 3.3 1.1 1.2-1.5 3-1.7 4.2-.5.2.2.1.7-.2.9-1 .6-1.7 1.4-1.7 2.4 0 .5.2.9.4 1.2-.8.2-1.6-.1-2.4-.5-1.1-.6-2-1.6-3.3-1.6-1.1 0-1.7.6-2.8.6-2.1 0-3.2-1.9-5-1.9-1.3 0-2.4.8-3.6.9-1.5.2-2.8 1.1-4.2 1.3.3-.7.8-1.2 1.4-1.6-.8-.5-1.2-1.2-1.2-2 .8.4 1.6.5 2.2.6z"
          />
          <circle cx="18.7" cy="7.3" r="0.9" fill="currentColor" />
        </>
      ) : null}
    </svg>
  );
}