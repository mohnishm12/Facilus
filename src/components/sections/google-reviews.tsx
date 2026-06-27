import { Star, ArrowUpRight, PenLine } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { GoogleG } from "@/components/brand/google-g";
import { reviews, googleProfile } from "@/data/reviews";

const avatarTones = [
  "bg-forest text-paper",
  "bg-azure text-white",
  "bg-teal-600 text-white",
  "bg-forest-500 text-paper",
  "bg-sage text-forest-deep",
];

function Stars({ n = 5, className = "" }: { n?: number; className?: string }) {
  return (
    <span
      className={`inline-flex text-[#FBBC05] ${className}`}
      role="img"
      aria-label={`${n} out of 5 stars`}
    >
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} className="size-4 fill-current" aria-hidden="true" />
      ))}
    </span>
  );
}

export function GoogleReviews() {
  return (
    <section className="relative overflow-hidden bg-cream-deep py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <Container size="wide" className="relative">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Rating summary */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow text-forest-500">Our happy clients</span>
            <h2 className="mt-3 text-display-sm text-forest">
              Trusted by hundreds of communities across Bengaluru
            </h2>

            <div className="mt-8 rounded-2xl bg-surface p-7 shadow-soft ring-hairline">
              <div className="flex items-center gap-3">
                <GoogleG className="size-8" />
                <span className="text-lg font-semibold text-forest">
                  Google Reviews
                </span>
              </div>
              <div className="mt-5 flex items-end gap-4">
                <span className="font-display text-6xl leading-none text-forest">
                  {googleProfile.rating}
                </span>
                <div className="pb-1">
                  <Stars />
                  <p className="mt-1 text-sm text-muted">
                    Based on{" "}
                    <strong className="font-semibold text-forest">
                      {googleProfile.total}
                    </strong>{" "}
                    reviews
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Button asChild className="flex-1">
                  <a href={googleProfile.url} target="_blank" rel="noopener noreferrer">
                    View all on Google
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="secondary" className="flex-1">
                  <a href={googleProfile.writeUrl} target="_blank" rel="noopener noreferrer">
                    <PenLine className="size-4" aria-hidden="true" />
                    Write a review
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Review cards */}
          <Stagger className="columns-1 gap-5 sm:columns-2 [&>*]:mb-5">
            {reviews.map((r, i) => (
              <StaggerItem key={i} className="break-inside-avoid">
                <figure className="rounded-2xl bg-surface p-6 ring-hairline">
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid size-11 shrink-0 place-items-center rounded-full text-sm font-semibold ${avatarTones[i % avatarTones.length]}`}
                      aria-hidden="true"
                    >
                      {r.initials}
                    </span>
                    <div className="min-w-0 flex-1">
                      <figcaption className="truncate font-medium text-forest">
                        {r.author}
                      </figcaption>
                      <Stars className="mt-0.5" />
                    </div>
                    <GoogleG className="size-5 shrink-0" />
                  </div>
                  <blockquote className="mt-4 text-[0.95rem] leading-relaxed text-ink-soft">
                    {r.text}
                  </blockquote>
                </figure>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
