"use client";

export function ResumePrint() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full bg-[#121212] px-4 py-2 text-sm text-[#f5f5f5] print:hidden"
    >
      Download Resume
    </button>
  );
}
