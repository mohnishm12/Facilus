import { Star, Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export function TestimonialsGrid({ limit }: { limit?: number }) {
  const items = limit ? testimonials.slice(0, limit) : testimonials;
  return (
    <Stagger className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((t, i) => (
        <StaggerItem key={i} className="h-full">
          <figure className="flex h-full flex-col rounded-2xl bg-surface p-6 ring-hairline">
            <Quote
              className="size-7 text-teal/50"
              aria-hidden="true"
              fill="currentColor"
            />
            <div className="mt-3 flex items-center gap-0.5 text-warning">
              {Array.from({ length: t.rating }).map((_, s) => (
                <Star key={s} className="size-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-ink">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 border-t border-border pt-4">
              <p className="font-medium text-forest">{t.author}</p>
              <p className="text-sm text-muted">
                {t.role} · {t.location}
              </p>
            </figcaption>
          </figure>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
