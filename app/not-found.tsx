import Link from "next/link";

export default function NotFound() {
  return (
    <main className="px-6 py-24 md:px-14">
      <div className="mx-auto max-w-[1440px]">
        <p className="text-[16px] text-[#151515]/50">404</p>
        <h1 className="mt-4 text-[clamp(3rem,8vw,7rem)] leading-[0.95] font-light tracking-[-0.05em]">
          Missing page
        </h1>
        <p className="mt-6 max-w-md text-[18px] text-[#151515]/70">That route is not part of this portfolio.</p>
        <Link href="/" className="mt-8 inline-flex text-[18px] font-medium underline decoration-[#151515]/25 underline-offset-4">
          Back home ↑
        </Link>
      </div>
    </main>
  );
}
