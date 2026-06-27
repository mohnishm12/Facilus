import { attributes } from "@/data/company";
import { attributeIcons } from "@/lib/icons";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

export function AttributesGrid() {
  return (
    <Stagger className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-border ring-1 ring-border sm:grid-cols-2 lg:grid-cols-3">
      {attributes.map((attr) => {
        const Icon = attributeIcons[attr.icon];
        return (
          <StaggerItem key={attr.title} className="h-full">
            <div className="group flex h-full flex-col bg-surface p-7 transition-colors duration-300 hover:bg-surface-soft">
              <span className="grid size-11 place-items-center rounded-xl bg-forest/[0.06] text-forest transition-all duration-300 group-hover:bg-forest group-hover:text-paper">
                <Icon className="size-[1.35rem]" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg text-forest">{attr.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                {attr.description}
              </p>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
