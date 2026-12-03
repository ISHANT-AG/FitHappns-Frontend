import Image from "next/image";
import type { Photo, Transformation } from "@/content/proof";

/**
 * Before/after pair (plus any extra client photos) shown in FULL: no cropping, original proportions, heads and
 * bodies intact (brief p.8: "Preserve full heads and proportions in photos").
 * Each photo's flex-grow equals its aspect ratio, so both render at the same
 * height whatever their original sizes. `maxHeight` caps that shared height.
 */
export function BeforeAfter({
  t,
  maxHeight = 380,
  priority = false,
}: {
  t: Transformation;
  maxHeight?: number;
  priority?: boolean;
}) {
  const ratio = (p: Photo) => p.width / p.height;
  const extra = t.extra ?? [];
  const total = ratio(t.before) + ratio(t.after) + extra.reduce((n, p) => n + ratio(p), 0);
  // Two wide (landscape) photos read better stacked than shrunk side by side.
  if (total > 2.6 && extra.length === 0) {
    return (
      <div className="mx-auto grid w-full max-w-[26rem] gap-2 sm:gap-3">
        <Shot photo={t.before} label="Before" name={t.name} grow={1} priority={priority} />
        <Shot photo={t.after} label="After" name={t.name} grow={1} priority={priority} />
      </div>
    );
  }
  const pairTotal = ratio(t.before) + ratio(t.after);
  const pair = (
    <>
      <Shot photo={t.before} label="Before" name={t.name} grow={ratio(t.before)} priority={priority} />
      <Shot photo={t.after} label="After" name={t.name} grow={ratio(t.after)} priority={priority} />
    </>
  );
  if (extra.length === 0) {
    return (
      <div className="mx-auto flex w-full gap-2 sm:gap-3" style={{ maxWidth: `${Math.round(maxHeight * total) + 12}px` }}>
        {pair}
      </div>
    );
  }
  // With extra photos: one equal-height row from md up; on phones the pair sits
  // above the extra photos so nothing gets too small.
  return (
    <>
      <div className="mx-auto hidden w-full gap-3 md:flex" style={{ maxWidth: `${Math.round(maxHeight * total) + 24}px` }}>
        {pair}
        {extra.map((p) => (
          <Shot key={p.src} photo={p} label={p.label} name={t.name} grow={ratio(p)} priority={priority} />
        ))}
      </div>
      <div className="mx-auto grid w-full max-w-[26rem] gap-2 md:hidden">
        <div className="mx-auto flex w-full gap-2" style={{ maxWidth: `${Math.round(maxHeight * pairTotal) + 8}px` }}>
          {pair}
        </div>
        {extra.map((p) => (
          <Shot key={p.src} photo={p} label={p.label} name={t.name} grow={1} priority={priority} />
        ))}
      </div>
    </>
  );
}

function Shot({
  photo,
  label,
  name,
  grow,
  priority,
}: {
  photo: Photo;
  label: string;
  name: string;
  grow: number;
  priority: boolean;
}) {
  return (
    <div className="relative min-w-0 overflow-hidden rounded-[var(--radius-md)] bg-surface-sunk" style={{ flex: `${grow * 100} 1 0%` }}>
      <Image
        src={photo.src}
        alt={
          label === "Before" || label === "After"
            ? `${name}, ${label.toLowerCase()} FitHappns coaching`
            : `${name}, ${label.toLowerCase()} photo from FitHappns coaching`
        }
        width={photo.width}
        height={photo.height}
        priority={priority}
        sizes="(min-width: 1024px) 300px, 46vw"
        className="block h-auto w-full"
      />
      <span
        className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase leading-none tracking-[0.14em] ${
          label === "Before" ? "bg-surface-dark/85 text-ink-inverse" : "bg-accent text-ink-inverse"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
