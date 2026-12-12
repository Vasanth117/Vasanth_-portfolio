"use client";

import { useTheme } from "./use-theme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  function toggle() {
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    window.dispatchEvent(new Event("themechange"));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={theme === "light"}
      className={`shrink-0 rounded-full border border-line bg-ink px-3 py-2 text-[11px] tracking-[0.14em] text-paper uppercase transition hover:bg-paper/10 ${className}`}
    >
      {theme === "dark" ? "White" : "Dark"}
    </button>
  );
}
