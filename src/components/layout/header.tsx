"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { primaryNav, type NavItem } from "@/data/navigation";
import { serviceIcons } from "@/lib/icons";
import { services } from "@/data/services";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleOpen = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const handleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-cream/85 shadow-soft backdrop-blur-lg"
          : "border-b border-transparent bg-cream/60 backdrop-blur-sm",
      )}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpenMenu(null);
      }}
    >
      <div className="mx-auto flex h-[4.75rem] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && handleOpen(item.label)}
                onMouseLeave={handleClose}
              >
                <DesktopNavItem
                  item={item}
                  active={isActive(pathname, item.href)}
                  open={openMenu === item.label}
                  onToggle={() =>
                    setOpenMenu((cur) =>
                      cur === item.label ? null : item.label,
                    )
                  }
                />
                {item.children && openMenu === item.label && (
                  <DesktopDropdown
                    item={item}
                    onNavigate={() => setOpenMenu(null)}
                    onMouseEnter={() => handleOpen(item.label)}
                    onMouseLeave={handleClose}
                  />
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.contact.phoneHref}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-forest transition-colors hover:bg-forest/[0.06] xl:inline-flex"
          >
            <Phone className="size-4" aria-hidden="true" />
            {siteConfig.contact.phone}
          </a>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">Get a quote</Link>
          </Button>

          {/* Mobile trigger */}
          <Dialog.Root open={mobileOpen} onOpenChange={setMobileOpen}>
            <Dialog.Trigger asChild>
              <button
                className="grid size-11 place-items-center rounded-full text-forest transition-colors hover:bg-forest/[0.06] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure"
                aria-label="Open menu"
              >
                <Menu className="size-6" aria-hidden="true" />
              </button>
            </Dialog.Trigger>
            <MobileNav pathname={pathname} onClose={() => setMobileOpen(false)} />
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}

function DesktopNavItem({
  item,
  active,
  open,
  onToggle,
}: {
  item: NavItem;
  active: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const base =
    "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors";
  if (item.children) {
    return (
      <button
        className={cn(
          base,
          active || open
            ? "text-forest bg-forest/[0.06]"
            : "text-ink-soft hover:text-forest hover:bg-forest/[0.04]",
        )}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={onToggle}
      >
        {item.label}
        <ChevronDown
          className={cn(
            "size-4 transition-transform duration-200",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>
    );
  }
  return (
    <Link
      href={item.href}
      className={cn(
        base,
        active
          ? "text-forest bg-forest/[0.06]"
          : "text-ink-soft hover:text-forest hover:bg-forest/[0.04]",
      )}
    >
      {item.label}
    </Link>
  );
}

function DesktopDropdown({
  item,
  onNavigate,
  onMouseEnter,
  onMouseLeave,
}: {
  item: NavItem;
  onNavigate: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) {
  const isMega = item.mega;
  return (
    <div
      role="menu"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={cn(
        "absolute top-full z-50 mt-2 origin-top animate-[fade-in_0.18s_ease] rounded-2xl border border-border bg-surface p-2 shadow-lift",
        isMega
          ? "left-1/2 w-[min(46rem,90vw)] -translate-x-1/2"
          : "left-0 w-72",
      )}
    >
      {isMega ? (
        <div className="grid grid-cols-2 gap-1">
          {services.map((s) => {
            const Icon = serviceIcons[s.icon];
            return (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                role="menuitem"
                onClick={onNavigate}
                className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-cream"
              >
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-forest/[0.06] text-forest transition-colors group-hover:bg-forest group-hover:text-paper">
                  <Icon className="size-[1.15rem]" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-forest">
                    {s.shortTitle}
                  </span>
                  <span className="block truncate text-xs text-muted">
                    {s.tagline}
                  </span>
                </span>
              </Link>
            );
          })}
          <Link
            href="/services"
            onClick={onNavigate}
            className="col-span-2 mt-1 flex items-center justify-between rounded-xl bg-cream px-4 py-3 text-sm font-medium text-forest transition-colors hover:bg-cream-deep"
          >
            View all services
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="flex flex-col">
          {item.children?.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              role="menuitem"
              onClick={onNavigate}
              className="flex flex-col gap-0.5 rounded-xl px-3 py-2.5 transition-colors hover:bg-cream"
            >
              <span className="text-sm font-medium text-forest">
                {child.label}
              </span>
              {child.description && (
                <span className="text-xs text-muted">{child.description}</span>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function MobileNav({
  pathname,
  onClose,
}: {
  pathname: string;
  onClose: () => void;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-forest-deep/30 backdrop-blur-sm data-[state=open]:animate-[fade-in_0.2s_ease]" />
      <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(22rem,92vw)] flex-col bg-cream shadow-lift data-[state=open]:animate-[slide-in_0.28s_cubic-bezier(0.16,1,0.3,1)]">
        <div className="flex h-[4.75rem] items-center justify-between border-b border-border px-5">
          <Logo />
          <Dialog.Close asChild>
            <button
              className="grid size-10 place-items-center rounded-full text-forest transition-colors hover:bg-forest/[0.06]"
              aria-label="Close menu"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </Dialog.Close>
        </div>
        <Dialog.Title className="sr-only">Navigation</Dialog.Title>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <Accordion type="multiple" className="w-full">
            {primaryNav.map((item) =>
              item.children ? (
                <AccordionItem key={item.label} value={item.label}>
                  <AccordionTrigger className="text-base">
                    {item.label}
                  </AccordionTrigger>
                  <AccordionContent className="pr-0">
                    <ul className="flex flex-col gap-1 pb-1">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={onClose}
                            className="block rounded-lg px-3 py-2 text-[0.95rem] text-ink-soft transition-colors hover:bg-surface hover:text-forest"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className={cn(
                    "block border-b border-border py-5 font-display text-lg",
                    isActive(pathname, item.href)
                      ? "text-forest-600"
                      : "text-forest",
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </Accordion>
        </div>

        <div className="border-t border-border p-5">
          <Button asChild className="w-full" size="lg">
            <Link href="/contact" onClick={onClose}>
              Get a quote
            </Link>
          </Button>
          <a
            href={siteConfig.contact.phoneHref}
            className="mt-3 flex items-center justify-center gap-2 text-sm font-medium text-forest"
          >
            <Phone className="size-4" aria-hidden="true" />
            {siteConfig.contact.phone}
          </a>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

function isActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
