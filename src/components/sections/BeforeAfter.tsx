import Image from "next/image";
import type { Photo, Transformation } from "@/content/proof";

/**
 * Before/after pair shown in FULL: no cropping, original proportions, heads and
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
  const total = ratio(t.before) + ratio(t.after);
  // Two wide (landscape) photos read better stacked than shrunk side by side.
  if (total > 2.6) {
    return (
      <div className="mx-auto grid w-full max-w-[26rem] gap-2 sm:gap-3">
        <Shot photo={t.before} label="Before" name={t.name} grow={1} priority={priority} />
        <Shot photo={t.after} label="After" name={t.name} grow={1} priority={priority} />
      </div>
    );
  }
  return (
    <div className="mx-auto flex w-full gap-2 sm:gap-3" style={{ maxWidth: `${Math.round(maxHeight * total) + 12}px` }}>
      <Shot photo={t.before} label="Before" name={t.name} grow={ratio(t.before)} priority={priority} />
      <Shot photo={t.after} label="After" name={t.name} grow={ratio(t.after)} priority={priority} />
    </div>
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
  label: "Before" | "After";
  name: string;
  grow: number;
  priority: boolean;
}) {
  return (
    <div className="relative min-w-0 overflow-hidden rounded-[var(--radius-md)] bg-surface-sunk" style={{ flex: `${grow} 1 0%` }}>
      <Image
        src={photo.src}
        alt={`${name}, ${label === "Before" ? "before" : "after"} FitHappns coaching`}
        width={photo.width}
        height={photo.height}
        priority={priority}
        sizes="(min-width: 1024px) 300px, 46vw"
        className="block h-auto w-full"
      />
      <span
        className={`absolute left-2 top-2 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase leading-none tracking-[0.14em] ${
          label === "After" ? "bg-accent text-ink-inverse" : "bg-surface-dark/85 text-ink-inverse"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
