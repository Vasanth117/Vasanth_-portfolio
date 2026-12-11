/**
 * Infinite row, adapted from Magic UI (MIT).
 * https://github.com/magicuidesign/magicui
 */

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];

  return (
    <div className="marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee-track flex w-max gap-3 py-2">
        {row.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="rounded-full border border-line bg-ink px-4 py-2 text-sm text-mute"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
