"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Star, ShieldCheck, Clock, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { GoogleG } from "@/components/brand/google-g";
import { siteConfig } from "@/lib/site";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-cream pt-32 pb-20 sm:pt-36 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(45rem 32rem at 88% -8%, rgba(226,241,246,0.55), transparent 60%), radial-gradient(40rem 34rem at -8% 65%, rgba(230,237,232,0.6), transparent 60%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Copy — rendered immediately (LCP) */}
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/70 px-3 py-1.5 text-xs font-medium text-forest-600 backdrop-blur">
              <ShieldCheck className="size-4 text-teal" aria-hidden="true" />
              ISO 41001:2018 &amp; 45001:2018 certified · Bengaluru
            </span>

            <h1 className="mt-6 text-display text-forest">
              Effortlessly manage your{" "}
              <span className="text-forest-500">Facility</span> with us.
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              Facilus is an ISO 41001:2018 and ISO 45001:2018 certified,
              technology-driven Integrated Facility Management company. Contact
              us today and let us help you achieve optimal facility maintenance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/contact">
                  Contact us today
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/services">Explore services</Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
              <span className="inline-flex items-center gap-2">
                <GoogleG className="size-5" />
                <span className="inline-flex items-center text-warning">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" aria-hidden="true" />
                  ))}
                </span>
                <strong className="font-semibold text-forest">
                  {siteConfig.stats.rating}
                </strong>
                <span className="text-muted">
                  ({siteConfig.stats.reviews} reviews)
                </span>
              </span>
              <span className="h-4 w-px bg-border-strong" />
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium text-forest transition-colors hover:text-forest-600"
              >
                <Phone className="size-4 text-teal" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
            </div>
          </div>

          {/* Visual — real project photography */}
          <motion.div
            className="relative mx-auto w-full max-w-md lg:max-w-none"
            initial={reduce ? false : { scale: 0.97, y: 14 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
          >
            <div className="relative aspect-[16/11] overflow-hidden rounded-[1.75rem] shadow-lift ring-1 ring-forest/10 sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="/images/hero.webp"
                alt="A premium residential community managed by Facilus in Bengaluru"
                fill
                priority
                quality={60}
                sizes="(max-width: 1024px) 92vw, 46vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/40 via-transparent to-transparent" />
            </div>

            <motion.div
              className="absolute -left-4 top-10 hidden rounded-2xl bg-paper/90 p-4 shadow-lift backdrop-blur ring-hairline sm:block"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-forest text-paper">
                  <Clock className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-lg leading-none text-forest">24/7</p>
                  <p className="text-xs text-muted">Support centre</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-5 right-2 hidden rounded-2xl bg-paper/90 p-4 shadow-lift backdrop-blur ring-hairline sm:block"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.62 }}
            >
              <p className="font-display text-2xl leading-none text-forest">100+</p>
              <p className="mt-1 text-xs text-muted">Initiatives in Bengaluru</p>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
