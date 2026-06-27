import type { Service } from "@/data/services";
import { ServiceCard } from "./service-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function ServicesGrid({
  items,
  columns = 3,
  className,
}: {
  items: Service[];
  columns?: 2 | 3 | 4;
  className?: string;
}) {
  const cols = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return (
    <Stagger className={cn("grid grid-cols-1 gap-5", cols, className)}>
      {items.map((service) => (
        <StaggerItem key={service.slug} className="h-full">
          <ServiceCard service={service} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
