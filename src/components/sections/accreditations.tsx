import Image from "next/image";
import { Reveal } from "@/components/motion/reveal";

const badges = [
  { image: "/images/certs/iso.webp", title: "ISO 41001 & 45001", label: "Certified Management Systems" },
  { image: "/images/certs/epf.webp", title: "EPF Registered", label: "Employees' Provident Fund" },
  { image: "/images/certs/esic.webp", title: "ESIC Registered", label: "Employees' State Insurance" },
  { image: "/images/certs/gst.webp", title: "GST Registered", label: "Goods & Services Tax" },
];

export function Accreditations() {
  return (
    <Reveal className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {badges.map((b) => (
        <div
          key={b.title}
          className="flex items-center gap-4 rounded-2xl bg-surface p-5 ring-hairline"
        >
          <span className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-border">
            <Image
              src={b.image}
              alt={b.title}
              fill
              sizes="56px"
              className="object-contain p-1.5"
            />
          </span>
          <div className="min-w-0">
            <p className="truncate font-medium text-forest">{b.title}</p>
            <p className="text-xs text-muted">{b.label}</p>
          </div>
        </div>
      ))}
    </Reveal>
  );
}
