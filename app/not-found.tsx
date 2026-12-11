import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[70svh] place-items-center px-5 pt-24 text-center">
      <div>
        <p className="font-display text-sm tracking-[0.22em] text-mute uppercase">.../ 404 ...</p>
        <h1 className="mt-3 font-display text-6xl uppercase">Missing page</h1>
        <p className="mt-3 text-sm text-mute">That route is not part of this portfolio.</p>
        <Link href="/" className="mt-6 inline-flex rounded-full border border-line px-5 py-2 text-sm">
          Back home
        </Link>
      </div>
    </main>
  );
}
