"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { experience, type ExperienceItem } from "@/content/site";
import { useReducedMotion } from "@/components/motion/use-reduced-motion";

const SWIPE_PX = 56;

export function InternCarousel() {
  const reduced = useReducedMotion();
  const lenis = useLenis();
  const count = experience.length;
  const slides = [experience[count - 1], ...experience, experience[0]];

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef(1);
  const [slide, setSlide] = useState(1);
  const [instant, setInstant] = useState(false);
  const [hover, setHover] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const drag = useRef({
    active: false,
    startX: 0,
    startY: 0,
    axis: null as null | "x" | "y",
    moved: false,
  });
  const paused = hover || dragging || pageHidden;

  const realIndex = slide === 0 ? count - 1 : slide === count + 1 ? 0 : slide - 1;

  const slideWidth = useCallback(() => viewportRef.current?.offsetWidth ?? 0, []);

  const sizeSlides = useCallback(() => {
    const track = trackRef.current;
    const width = slideWidth();
    if (!track || !width) return;
    Array.from(track.children).forEach((child) => {
      const node = child as HTMLElement;
      node.style.flex = `0 0 ${width}px`;
      node.style.width = `${width}px`;
    });
  }, [slideWidth]);

  const applyTransform = useCallback(
    (trackIndex: number, dragX = 0, withAnim = true) => {
      const track = trackRef.current;
      const width = slideWidth();
      if (!track || !width) return;
      track.style.transition = withAnim
        ? "transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)"
        : "none";
      track.style.transform = `translate3d(${-trackIndex * width + dragX}px, 0, 0)`;
    },
    [slideWidth],
  );

  const go = useCallback(
    (next: number, withAnim = true) => {
      slideRef.current = next;
      setSlide(next);
      applyTransform(next, 0, withAnim && !reduced);
    },
    [applyTransform, reduced],
  );

  const syncHeight = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    let max = 0;
    Array.from(track.children).forEach((child) => {
      const article = (child.firstElementChild as HTMLElement | null) ?? (child as HTMLElement);
      max = Math.max(max, article.offsetHeight);
    });
    if (max) viewport.style.height = `${max + 20}px`;
  }, []);

  useLayoutEffect(() => {
    sizeSlides();
    applyTransform(slideRef.current, 0, false);
    syncHeight();
  }, [applyTransform, sizeSlides, syncHeight]);

  useEffect(() => {
    syncHeight();
  }, [slide, syncHeight]);

  useEffect(() => {
    const onVis = () => setPageHidden(document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    const onResize = () => {
      sizeSlides();
      applyTransform(slideRef.current, 0, false);
      syncHeight();
    };
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
    };
  }, [applyTransform, sizeSlides, syncHeight]);

  const snapClones = () => {
    const current = slideRef.current;
    if (current === count + 1) {
      setInstant(true);
      go(1, false);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setInstant(false));
      });
    } else if (current === 0) {
      setInstant(true);
      go(count, false);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setInstant(false));
      });
    }
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      axis: null,
      moved: false,
    };
    viewportRef.current?.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const dx = event.clientX - drag.current.startX;
    const dy = event.clientY - drag.current.startY;

    if (drag.current.axis === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      drag.current.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (drag.current.axis === "y") {
        drag.current.active = false;
        return;
      }
      setDragging(true);
      applyTransform(slideRef.current, 0, false);
      lenis?.stop();
    }

    if (drag.current.axis !== "x") return;
    drag.current.moved = true;
    applyTransform(slideRef.current, dx, false);
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active && drag.current.axis !== "x") {
      drag.current.moved = false;
      return;
    }
    const dx = event.clientX - drag.current.startX;
    const swiped = drag.current.axis === "x";
    drag.current.active = false;
    setDragging(false);
    lenis?.start();

    if (swiped) {
      if (dx <= -SWIPE_PX) go(slideRef.current + 1);
      else if (dx >= SWIPE_PX) go(slideRef.current - 1);
      else applyTransform(slideRef.current, 0, !reduced);
    }

    window.setTimeout(() => {
      drag.current.moved = false;
      drag.current.axis = null;
    }, 80);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(slideRef.current + 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(slideRef.current - 1);
    }
  };

  return (
    <div
      className="intern-carousel outline-none"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocusCapture={() => setHover(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setHover(false);
        }
      }}
    >
      <div
        ref={viewportRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Internships"
        tabIndex={0}
        className="@container relative cursor-grab touch-pan-y overflow-hidden border-t border-[#151515]/15 bg-[#f1efed] pt-5 select-none md:!border-t-0 md:pt-[2.8rem] active:cursor-grabbing"
        style={{ transition: reduced ? undefined : "height 0.35s cubic-bezier(0.22, 1, 0.36, 1)" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        onClickCapture={(event) => {
          if (drag.current.moved) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        <div
          ref={trackRef}
          className="flex will-change-transform"
          onTransitionEnd={(event) => {
            if (event.target !== trackRef.current || instant) return;
            snapClones();
          }}
        >
          {slides.map((item, index) => (
            <div key={`${item.company}-${item.start}-${index}`} className="w-[100cqi] min-w-[100cqi] shrink-0 overflow-hidden bg-[#f1efed]">
              <InternSlide item={item} active={index === slide} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <p className="text-[11px] font-medium tracking-[0.2em] text-[#151515]/40 uppercase">
          {String(realIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </p>
        <div className="flex items-center gap-1.5">
          {experience.map((item, index) => (
            <button
              key={item.company}
              type="button"
              aria-label={`Show ${item.company}`}
              aria-current={index === realIndex}
              className={
                index === realIndex
                  ? "h-[2px] w-7 bg-[#151515]"
                  : "h-[2px] w-3 bg-[#151515]/22 transition-colors hover:bg-[#151515]/45"
              }
              onClick={() => go(index + 1)}
            />
          ))}
        </div>
        {!reduced ? (
          <span className="relative ml-auto h-px w-16 overflow-hidden bg-[#151515]/12">
            <span
              key={slide}
              className="intern-progress absolute inset-y-0 left-0 bg-[#151515]"
              style={{ animationPlayState: paused ? "paused" : "running" }}
              onAnimationEnd={() => go(slideRef.current + 1)}
            />
          </span>
        ) : null}
      </div>
    </div>
  );
}

function InternSlide({ item, active }: { item: ExperienceItem; active: boolean }) {
  return (
    <article
      aria-hidden={!active}
      className="grid gap-6 bg-[#f1efed] pr-1 md:grid-cols-[minmax(0,1fr)_minmax(16rem,20rem)] md:items-center md:gap-8"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <h3 className="text-[1.45rem] leading-[1.05] font-medium tracking-[-0.04em] text-[#151515]">
            {item.company}
          </h3>
          {item.latest ? (
            <span className="text-[10px] font-medium tracking-[0.16em] text-[#151515]/45 uppercase">
              Latest
            </span>
          ) : null}
        </div>
        <p className="mt-1.5 text-[17px] tracking-[-0.02em] text-[#151515]/75">{item.role}</p>
        <p className="mt-2 text-[13.5px] text-[#151515]/50">
          {formatTenure(item)}
          <span className="mx-1.5 text-[#151515]/25">·</span>
          {item.location}
          <span className="mx-1.5 text-[#151515]/25">·</span>
          {item.duration}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {item.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-[#151515]/15 px-2.5 py-0.5 text-[12px] tracking-[-0.02em] text-[#151515]/75"
            >
              {tech}
            </li>
          ))}
        </ul>

        <ul className="mt-4 grid gap-1.5 text-[14.5px] leading-6 text-[#151515]/70">
          {item.responsibilities.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      {item.certificateHref ? <CertificateTile item={item} /> : null}
    </article>
  );
}

function CertificateTile({ item }: { item: ExperienceItem }) {
  return (
    <a
      href={item.certificateHref}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      className="group/cert block w-full max-w-[20rem] cursor-pointer justify-self-start md:justify-self-end"
      aria-label={`Open ${item.company} internship certificate`}
    >
      <span className="relative block overflow-hidden rounded-[0.55rem] bg-[#f7f6f3] shadow-[0_10px_28px_rgba(21,21,21,0.08)]">
        <span className="relative block aspect-[3/2]">
          {item.certificateSrc ? (
            <Image
              src={item.certificateSrc}
              alt={`${item.company} internship certificate`}
              fill
              draggable={false}
              sizes="(max-width: 768px) 80vw, 320px"
              className="pointer-events-none object-cover object-top"
            />
          ) : (
            <span className="flex h-full flex-col items-center justify-center px-4 text-center">
              <span className="text-[10px] tracking-[0.18em] text-[#151515]/40 uppercase">
                Certificate
              </span>
              <span className="mt-2 text-[15px] font-medium tracking-[-0.03em] text-[#151515]">
                {item.company}
              </span>
            </span>
          )}
        </span>
      </span>
    </a>
  );
}

function formatTenure(item: ExperienceItem) {
  return item.start === item.end ? item.start : `${item.start} – ${item.end}`;
}
