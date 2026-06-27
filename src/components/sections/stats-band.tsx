"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { stats } from "@/data/company";
import { Container } from "@/components/ui/container";

export function StatsBand() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative overflow-hidden bg-forest py-16 text-paper sm:py-20">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.07]" />
      <div className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full bg-teal/10 blur-3xl" />
      <Container size="wide" className="relative">
        <div
          ref={ref}
          className="grid grid-cols-2 gap-8 divide-paper/10 lg:grid-cols-4 lg:divide-x"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="lg:px-6 lg:first:pl-0">
              <div className="font-display text-4xl text-paper sm:text-5xl">
                <CountValue value={stat.value} animate={inView} />
                <span className="text-teal">{stat.suffix}</span>
              </div>
              <p className="mt-2 text-sm text-paper/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function CountValue({ value, animate }: { value: string; animate: boolean }) {
  const reduce = useReducedMotion();
  const isNumeric = /^\d+(\.\d+)?$/.test(value);
  const target = Number(value);
  const decimals = value.includes(".") ? value.split(".")[1].length : 0;
  const [display, setDisplay] = React.useState(
    isNumeric && !reduce ? "0" : value,
  );

  React.useEffect(() => {
    if (!animate || !isNumeric || reduce) return;
    let raf = 0;
    const duration = 1400;
    let start: number | null = null;
    const tick = (t: number) => {
      if (start === null) start = t;
      const progress = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay((eased * target).toFixed(decimals));
      if (progress < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animate, isNumeric, reduce, target, decimals, value]);

  return <span>{display}</span>;
}
