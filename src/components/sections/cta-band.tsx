import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { siteConfig, whatsappLink } from "@/lib/site";

interface CtaBandProps {
  title?: string;
  description?: string;
  className?: string;
}

export function CtaBand({
  title = "Let's build better environments together.",
  description = "Tell us about your property and we'll put together a transparent, no-obligation proposal — usually within two working days.",
}: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-forest-deep py-20 text-paper sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.06]" />
      <div className="pointer-events-none absolute left-1/2 top-0 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal/10 blur-3xl" />
      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-display-sm text-paper">{title}</h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-paper/70">
            {description}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" variant="light">
              <Link href="/contact">
                Get a quote
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline-light">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
            </Button>
          </div>
          <a
            href={siteConfig.contact.phoneHref}
            className="mt-7 inline-flex items-center gap-2 text-sm text-paper/70 transition-colors hover:text-paper"
          >
            <Phone className="size-4 text-teal" aria-hidden="true" />
            Prefer to talk? {siteConfig.contact.phone}
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
