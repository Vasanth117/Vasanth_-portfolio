"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { primaryNav } from "@/content/site";
import { cn } from "@/lib/cn";

export function SiteHeader() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = primaryNav
      .map((item) => document.getElementById(item.href.split("#")[1] ?? ""))
      .filter((node): node is HTMLElement => Boolean(node));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-18% 0px -55% 0px", threshold: [0.15, 0.4] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#f1efed]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 pt-5 pb-4 md:grid md:grid-cols-[1fr_auto_1fr] md:px-14">
        <Link
          href="/#content"
          className="name-in text-[18px] font-bold tracking-[-0.03em] md:justify-self-start md:text-[22px]"
        >
          Vasanth
        </Link>
        <nav aria-label="Primary" className="links-in flex items-center justify-end gap-x-3 sm:gap-x-6 md:justify-center md:gap-x-8">
          {primaryNav.map((item) => {
            const id = item.href.split("#")[1] ?? "";
            const current = active === id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "text-[14px] font-medium tracking-[-0.03em] transition-opacity sm:text-[18px] md:text-[20px]",
                  current ? "opacity-100" : "opacity-80 hover:opacity-45",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
        <span className="hidden md:block" aria-hidden />
      </div>
      <div className="mx-auto max-w-[1440px] px-6 md:px-14">
        <div className="rule-in h-px bg-[#151515]" />
      </div>
    </header>
  );
}
