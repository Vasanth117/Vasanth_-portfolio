import { navigation, profile } from "@/content/site";

const socials = [
  { href: profile.github, label: "GitHub" },
  { href: profile.linkedin, label: "LinkedIn" },
  { href: `mailto:${profile.email}`, label: "Email" },
  { href: profile.resumeHref, label: "Resume" },
];

export function SiteFooter() {
  return (
    <footer className="bg-[#151515] text-[#f1efed]">
      <div className="mx-auto max-w-[1440px] overflow-hidden px-6 py-16 md:px-14 md:py-24">
        <p className="text-[clamp(2.8rem,8vw,7.5rem)] leading-[0.92] font-light tracking-[-0.05em]">
          Let&apos;s work together
        </p>
        <div className="mt-12 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3">
          <ul className="grid gap-2 text-[18px] font-medium md:text-[20px]">
            {socials.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="transition-opacity hover:opacity-50"
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {item.label} ↑
                </a>
              </li>
            ))}
          </ul>
          <p className="max-w-sm text-[16px] leading-7 font-medium text-[#f1efed]/75 md:text-[18px]">
            {profile.availability}. {profile.quote}
          </p>
          <a href={`mailto:${profile.email}`} className="text-[18px] font-medium underline decoration-white/25 underline-offset-4 md:justify-self-end md:text-[20px]">
            {profile.email}
          </a>
        </div>
        <div className="mt-14 flex flex-wrap items-end justify-between gap-6 border-t border-white/15 pt-8">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[14px] font-medium text-[#f1efed]/70">
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-[#f1efed]">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#content" className="text-[14px] font-medium text-[#f1efed]/70 hover:text-[#f1efed]">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
