import Image from "next/image";
import { clientProjects } from "@/data/clients";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function ClientsGrid({
  limit,
  className,
}: {
  limit?: number;
  className?: string;
}) {
  const items = limit ? clientProjects.slice(0, limit) : clientProjects;
  return (
    <Stagger
      className={cn(
        "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4",
        className,
      )}
    >
      {items.map((c, i) => (
        <StaggerItem key={c.name}>
          <figure className="group relative aspect-[4/3] overflow-hidden rounded-xl ring-hairline">
            <Image
              src={c.image}
              alt={`${c.name} — a community managed by Facilus`}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              loading={i < 8 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-3.5">
              <span className="text-sm font-medium text-paper drop-shadow-sm">
                {c.name}
              </span>
            </figcaption>
          </figure>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/** Continuous marquee strip of project names — a lightweight "logo wall". */
export function ClientsMarquee() {
  const row = [...clientProjects, ...clientProjects];
  return (
    <div className="marquee-pause relative flex overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-cream to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-cream to-transparent" />
      <ul className="animate-marquee flex shrink-0 items-center gap-3 pr-3">
        {row.map((c, i) => (
          <li
            key={i}
            className="whitespace-nowrap rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-medium text-forest-600"
          >
            {c.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
