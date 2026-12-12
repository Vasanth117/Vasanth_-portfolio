const washes = [
  "radial-gradient(circle at 20% 20%, rgba(234,170,0,0.35), transparent 42%), linear-gradient(160deg, #4a1844, #2a0a26)",
  "radial-gradient(circle at 80% 30%, rgba(221,227,232,0.28), transparent 40%), linear-gradient(200deg, #3a0f34, #1c0819)",
  "radial-gradient(circle at 40% 80%, rgba(234,170,0,0.22), transparent 46%), linear-gradient(180deg, #5a2052, #2a0a26)",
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
