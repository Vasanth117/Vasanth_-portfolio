import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { fullName, profile } from "@/content/site";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteFrame } from "@/components/layout/site-frame";
import { SiteHeader } from "@/components/layout/site-header";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "devicon/devicon.min.css";
import "./globals.css";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${fullName()} · ${profile.role}`,
    template: `%s · ${fullName()}`,
  },
  description: profile.summary,
  formatDetection: {
    telephone: false,
    date: false,
    email: false,
    address: false,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} h-full antialiased`} suppressHydrationWarning>
      <body
        className="min-h-full bg-[#f1efed] text-[#151515] [@media(pointer:fine)]:cursor-none"
        suppressHydrationWarning
      >
        <SiteFrame />
        <SmoothScroll>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#151515] focus:px-4 focus:py-2 focus:text-[#f1efed]"
          >
            Skip to content
          </a>
          <SiteHeader />
          <div id="content" className="relative z-10">
            {children}
          </div>
          <SiteFooter />
        </SmoothScroll>
      </body>
    </html>
  );
}
