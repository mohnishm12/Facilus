import { processSteps } from "@/data/company";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export function ProcessTimeline() {
  return (
    <div className="relative">
      {/* connecting line (desktop) */}
      <div
        className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-border-strong to-transparent lg:block"
        aria-hidden="true"
      />
      <Stagger className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step) => (
          <StaggerItem key={step.number}>
            <div className="relative">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-surface font-display text-xl text-forest shadow-soft ring-hairline">
                {step.number}
              </div>
              <h3 className="mt-5 text-lg text-forest">{step.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                {step.description}
              </p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
