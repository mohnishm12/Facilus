import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site";
import { footerNav } from "@/data/navigation";
import { Logo } from "@/components/brand/logo";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import { socialIcons } from "@/components/brand/social-icons";

const socialOrder = [
  { key: "linkedin", href: siteConfig.socials.linkedin, label: "LinkedIn" },
  { key: "instagram", href: siteConfig.socials.instagram, label: "Instagram" },
  { key: "facebook", href: siteConfig.socials.facebook, label: "Facebook" },
  { key: "youtube", href: siteConfig.socials.youtube, label: "YouTube" },
  { key: "twitter", href: siteConfig.socials.twitter, label: "X (Twitter)" },
] as const;

export function Footer() {
  const year = 2024;
  return (
    <footer className="relative bg-forest text-paper">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand + newsletter */}
          <div className="lg:col-span-4">
            <Logo invert />
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-paper/70">
              {siteConfig.description}
            </p>

            <div className="mt-7">
              <p className="text-sm font-medium text-paper/90">
                Facility insights, occasionally.
              </p>
              <div className="mt-3 max-w-sm">
                <NewsletterForm invert />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {siteConfig.certifications.map((c) => (
                <span
                  key={c.code}
                  className="rounded-full border border-paper/15 bg-paper/5 px-3 py-1 text-xs font-medium text-paper/80"
                  title={c.label}
                >
                  {c.code}
                </span>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            {footerNav.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="eyebrow text-[#5cc0e2]">{col.title}</h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-paper/70 transition-colors hover:text-paper"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="eyebrow text-[#5cc0e2]">Get in touch</h2>
            <ul className="mt-4 flex flex-col gap-4 text-sm">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="group flex items-start gap-3 text-paper/80 transition-colors hover:text-paper"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-start gap-3 text-paper/80 transition-colors hover:text-paper"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-paper/80">
                <MapPin className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
                {siteConfig.contact.addressDisplay}
              </li>
              <li className="flex items-start gap-3 text-paper/70">
                <Clock className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
                {siteConfig.contact.hours}
              </li>
            </ul>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper/10 px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-paper/15"
            >
              Chat on WhatsApp
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-6 border-t border-paper/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-paper/55">
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <Link href="/privacy-policy" className="text-paper/60 hover:text-paper">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-paper/60 hover:text-paper">
              Terms of Use
            </Link>
            <a
              href={siteConfig.apps.employeeLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/60 hover:text-paper"
            >
              Employee Login
            </a>
            <a
              href={siteConfig.apps.fmsSoftware}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/60 hover:text-paper"
            >
              FMS Software
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            {socialOrder.map((s) => {
              const Icon = socialIcons[s.key];
              return (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-9 place-items-center rounded-full text-paper/65 transition-colors hover:bg-paper/10 hover:text-paper"
                >
                  <Icon className="size-[1.1rem]" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
