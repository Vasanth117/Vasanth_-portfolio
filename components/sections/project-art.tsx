const washes = [
  "radial-gradient(circle at 20% 20%, rgba(245,245,245,0.18), transparent 42%), linear-gradient(160deg, #1a1a1a, #0c0c0c)",
  "radial-gradient(circle at 80% 30%, rgba(166,166,166,0.28), transparent 40%), linear-gradient(200deg, #141414, #090909)",
  "radial-gradient(circle at 40% 80%, rgba(245,245,245,0.12), transparent 46%), linear-gradient(180deg, #181818, #0a0a0a)",
];

export function ProjectArt({ name, index }: { name: string; index: number }) {
  const wash = washes[index % washes.length];

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line" style={{ background: wash }}>
      <div className="absolute inset-5 rounded-xl border border-white/10 bg-black/35 p-4">
        <div className="mb-3 h-2 w-24 rounded-full bg-white/20" />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-16 rounded-lg bg-white/10" />
          <div className="col-span-2 h-16 rounded-lg bg-white/5" />
          <div className="col-span-2 h-8 rounded-lg bg-white/5" />
          <div className="h-8 rounded-lg bg-white/10" />
        </div>
      </div>
      <p className="absolute bottom-4 left-5 font-display text-2xl tracking-wide text-white uppercase">{name}</p>
    </div>
  );
}
