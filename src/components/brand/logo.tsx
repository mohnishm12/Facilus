import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

interface LogoProps {
  className?: string;
  invert?: boolean;
  showWordmark?: boolean;
  href?: string | null;
}

export function Logo({
  className,
  invert = false,
  showWordmark = true,
  href = "/",
}: LogoProps) {
  const content = (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-white shadow-soft ring-1 ring-black/5">
        <Image
          src="/brand/facilus-mark.png"
          alt=""
          width={40}
          height={40}
          className="size-9 object-contain"
          priority
        />
      </span>
      {showWordmark && (
        <span
          className={cn(
            "font-display text-[1.4rem] leading-none tracking-tight",
            invert ? "text-paper" : "text-forest",
          )}
          style={{ fontWeight: 560 }}
        >
          Facilus
        </span>
      )}
    </span>
  );

  if (href === null) return content;

  return (
    <Link
      href={href}
      aria-label={`${siteConfig.name} — home`}
      className="inline-flex rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
    >
      {content}
    </Link>
  );
}
