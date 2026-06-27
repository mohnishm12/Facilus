"use client";

import * as React from "react";
import { whatsappLink, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function WhatsappGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.5 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35ZM12.04 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.42 9.42 0 0 1 14.65-11.6 9.36 9.36 0 0 1 2.76 6.67c0 5.2-4.23 9.35-9.38 9.35Zm7.96-17.3A11.18 11.18 0 0 0 12.03.86C5.86.86.85 5.87.85 12.04c0 1.97.52 3.9 1.5 5.6L.76 23.5l6.01-1.58a11.16 11.16 0 0 0 5.26 1.34h.01c6.17 0 11.18-5.01 11.18-11.18 0-2.99-1.16-5.8-3.28-7.91Z" />
    </svg>
  );
}

export function WhatsappFloat() {
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
      className={cn(
        "group fixed bottom-5 right-5 z-40 flex items-center gap-0 overflow-hidden rounded-full bg-[#1f9e57] text-white shadow-lift transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "hover:bg-[#1b8b4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <span className="grid size-14 shrink-0 place-items-center">
        <WhatsappGlyph className="size-7" />
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#1f9e57]/40 [animation-duration:2.4s]" />
      </span>
      <span className="max-w-0 whitespace-nowrap pr-0 text-sm font-medium transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:max-w-40 group-hover:pr-5">
        Chat with us
      </span>
    </a>
  );
}
