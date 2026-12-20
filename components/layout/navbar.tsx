"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation, profile } from "@/content/site";
import { cn } from "@/lib/cn";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { Mark } from "./mark";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPathname === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname === "/") return null;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors",
        scrolled || open
          ? "border-line bg-void/85 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="Home">
          <Mark />
          <span className="font-display text-[11px] leading-tight tracking-[0.16em] uppercase">
            {profile.firstName}
            <br />
            {profile.lastName}
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="ml-4 hidden min-w-0 flex-1 items-center justify-center gap-x-2.5 xl:flex"
        >
          {navigation.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "shrink-0 text-[12px] transition-colors",
                  active ? "text-accent" : "text-mute hover:text-paper",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/#contact"
            className="hidden shrink-0 rounded-full border border-accent bg-accent px-4 py-2 text-sm font-medium text-on-accent transition hover:brightness-110 xl:inline-flex"
          >
            {profile.cta}
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpenPathname((value) => (value === pathname ? null : pathname))}
          >
            <span className="flex w-4 flex-col gap-1">
              <span className="h-px w-full bg-paper" />
              <span className="h-px w-full bg-paper" />
              <span className="h-px w-3 bg-paper" />
            </span>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line px-5 py-4 xl:hidden">
          <ul className="grid gap-1">
            {navigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpenPathname(null)}
                    className={cn(
                      "block rounded-xl px-3 py-2.5 text-sm",
                      active ? "bg-accent/15 text-accent" : "text-mute",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
