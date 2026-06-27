import { Target, Eye, Heart } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { mission, vision, whyChoose } from "@/data/company";

export function MissionVision() {
  return (
    <div className="space-y-12">
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal>
          <article className="flex h-full flex-col rounded-2xl bg-forest p-8 text-paper shadow-soft">
            <span className="grid size-12 place-items-center rounded-xl bg-paper/10 text-teal">
              <Target className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl text-paper">Our Mission</h3>
            <p className="mt-3 leading-relaxed text-paper/80">{mission}</p>
          </article>
        </Reveal>
        <Reveal delay={0.08}>
          <article className="flex h-full flex-col rounded-2xl bg-surface p-8 shadow-soft ring-hairline">
            <span className="grid size-12 place-items-center rounded-xl bg-teal-soft text-teal-600">
              <Eye className="size-6" aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-2xl text-forest">Our Vision</h3>
            <p className="mt-3 leading-relaxed text-ink-soft">{vision}</p>
          </article>
        </Reveal>
      </div>

      <div>
        <div className="mb-6 flex items-center gap-3">
          <Heart className="size-5 text-forest-500" aria-hidden="true" />
          <h3 className="text-xl text-forest">Why choose Facilus</h3>
        </div>
        <Stagger className="grid gap-5 md:grid-cols-3">
          {whyChoose.map((w) => (
            <StaggerItem key={w.title}>
              <div className="h-full rounded-2xl bg-surface p-6 ring-hairline">
                <h4 className="text-lg text-forest">{w.title}</h4>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                  {w.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </div>
  );
}
