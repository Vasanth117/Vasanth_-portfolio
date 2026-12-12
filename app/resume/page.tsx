import type { Metadata } from "next";
import { ResumePrint } from "@/components/resume-print";
import {
  education,
  experience,
  fullName,
  profile,
  skillGroups,
} from "@/content/site";

export const metadata: Metadata = { title: "Resume" };

export default function ResumePage() {
  return (
    <main className="px-6 py-12 md:px-14 md:py-16">
      <article className="mx-auto max-w-3xl bg-[#f1efed] text-[#151515] print:p-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#121212]/60">{profile.role}</p>
            <h1 className="text-[clamp(2.6rem,6vw,4.5rem)] font-light tracking-[-0.05em]">{fullName()}</h1>
          </div>
          <ResumePrint />
        </div>
        <p className="mt-4 text-sm leading-6">{profile.summary}</p>
        <p className="mt-2 text-sm text-[#121212]/70">
          {profile.email} · {profile.location}
        </p>

        <Section title="Experience">
          {experience.map((item) => (
            <div key={item.company} className="mt-4">
              <p className="font-medium">
                {item.role} — {item.company}
              </p>
              <p className="text-xs text-[#121212]/60">
                {item.start} – {item.end} · {item.location}
              </p>
              <ul className="mt-2 list-disc pl-5 text-sm leading-6">
                {item.responsibilities.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </Section>

        <Section title="Education">
          {education.map((item) => (
            <p key={item.school} className="mt-3 text-sm">
              <span className="font-medium">{item.credential}</span> · {item.school}
              <span className="text-[#121212]/60"> · {item.years}</span>
            </p>
          ))}
        </Section>

        <Section title="Skills">
          <ul className="mt-3 grid gap-2 text-sm">
            {skillGroups.map((group) => (
              <li key={group.title}>
                <span className="font-medium">{group.title}. </span>
                {group.items.join(", ")}
              </li>
            ))}
          </ul>
        </Section>

        <p className="mt-10 text-xs text-[#121212]/50 print:hidden">
          This page is the resume template. Replace the copy in content/site.ts, then print to PDF.
        </p>
      </article>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 border-t border-[#121212]/15 pt-4">
      <h2 className="text-[22px] font-medium tracking-[-0.03em]">{title}</h2>
      {children}
    </section>
  );
}

