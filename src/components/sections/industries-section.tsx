import { Check } from "lucide-react";
import { industries } from "@/data/industries";
import { industryIcons } from "@/lib/icons";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export function IndustriesGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {industries.map((industry) => {
        const Icon = industryIcons[industry.icon];
        return (
          <StaggerItem key={industry.slug} className="h-full">
            <article className="group flex h-full flex-col rounded-2xl bg-surface p-6 ring-hairline transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-lift">
              <span className="grid size-12 place-items-center rounded-xl bg-teal-soft text-teal-600 transition-colors group-hover:bg-teal group-hover:text-white">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-xl text-forest">{industry.name}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                {industry.summary}
              </p>
              {detailed && (
                <ul className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                  {industry.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-ink-soft"
                    >
                      <Check
                        className="mt-0.5 size-4 shrink-0 text-forest-500"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
