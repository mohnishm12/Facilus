import { cn } from "@/lib/utils";
import { Container } from "./container";
import { Reveal } from "@/components/motion/reveal";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Background treatment. */
  surface?: "cream" | "cream-deep" | "surface" | "forest" | "transparent";
  containerSize?: "default" | "narrow" | "wide";
  /** Disable the inner Container (for full-bleed sections). */
  bleed?: boolean;
}

const surfaces = {
  cream: "bg-cream",
  "cream-deep": "bg-cream-deep",
  surface: "bg-surface",
  forest: "bg-forest text-paper",
  transparent: "",
};

export function Section({
  className,
  surface = "cream",
  containerSize = "default",
  bleed = false,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn("relative py-20 sm:py-28", surfaces[surface], className)}
      {...props}
    >
      {bleed ? children : <Container size={containerSize}>{children}</Container>}
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  invert?: boolean;
  className?: string;
  as?: "h2" | "h1";
  children?: React.ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  invert = false,
  className,
  as = "h2",
  children,
}: SectionHeaderProps) {
  const Heading = as;
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center mx-auto max-w-2xl",
        align === "left" && "max-w-2xl",
        className,
      )}
    >
      {eyebrow && (
        <span
          className={cn(
            "eyebrow",
            invert ? "text-teal" : "text-forest-500",
          )}
        >
          {eyebrow}
        </span>
      )}
      <Heading
        className={cn(
          "text-display-sm",
          invert && "text-paper",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "text-lg leading-relaxed",
            invert ? "text-paper/75" : "text-ink-soft",
          )}
        >
          {description}
        </p>
      )}
      {children && <div className="mt-2">{children}</div>}
    </Reveal>
  );
}
