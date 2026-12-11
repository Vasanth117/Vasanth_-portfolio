import type { Metadata } from "next";
import { Nunito, Oswald } from "next/font/google";
import { fullName, profile } from "@/content/site";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SiteAtmosphere } from "@/components/motion/site-atmosphere";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

export const metadata: Metadata = {
  title: {
    default: `${fullName()} · ${profile.role}`,
    template: `%s · ${fullName()}`,
  },
  description: profile.summary,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${nunito.variable} ${oswald.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";}document.documentElement.dataset.theme=t;}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full bg-transparent text-paper">
        <div className="pointer-events-none fixed inset-0 -z-20 bg-void" />
        <SiteAtmosphere />
        <SmoothScroll>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
          >
            Skip to content
          </a>
          <Navbar />
          <div id="content">{children}</div>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
