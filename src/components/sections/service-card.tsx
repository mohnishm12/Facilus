import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { serviceIcons } from "@/lib/icons";
import { cn } from "@/lib/utils";

export function ServiceCard({
  service,
  className,
}: {
  service: Service;
  className?: string;
}) {
  const Icon = serviceIcons[service.icon];
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl bg-surface ring-hairline transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
        className,
      )}
    >
      {/* Image / icon panel */}
      <div className="relative aspect-[16/10] overflow-hidden">
        {service.image ? (
          <>
            <Image
              src={service.image}
              alt={`Facilus ${service.title}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/45 via-transparent to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-forest to-forest-700">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12]" />
            <Icon className="size-14 text-paper/85" aria-hidden="true" />
          </div>
        )}
        <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-xl bg-paper/90 text-forest shadow-soft backdrop-blur">
          <Icon className="size-[1.35rem]" aria-hidden="true" />
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl text-forest">{service.shortTitle}</h3>
          <ArrowUpRight className="mt-1 size-5 shrink-0 text-faint transition-all duration-300 group-hover:text-forest group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </div>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">
          {service.summary}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-forest-600">
          Learn more
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
