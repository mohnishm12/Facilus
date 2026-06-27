import {
  Building2,
  Droplets,
  CloudRain,
  Sparkles,
  Waves,
  Cylinder,
  Leaf,
  ShieldCheck,
  Headset,
  Bug,
  Wrench,
  ClipboardCheck,
  Building,
  Store,
  Factory,
  GraduationCap,
  ShoppingBag,
  Users,
  Eye,
  Cpu,
  LayoutGrid,
  Recycle,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIcon } from "@/data/services";
import type { IndustryIcon } from "@/data/industries";
import type { AttributeIcon } from "@/data/company";

export const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  ifm: Building2,
  water: Droplets,
  rainwater: CloudRain,
  housekeeping: Sparkles,
  pool: Waves,
  tank: Cylinder,
  gardening: Leaf,
  security: ShieldCheck,
  onDemand: Headset,
  pest: Bug,
  engineering: Wrench,
  audit: ClipboardCheck,
};

export const industryIcons: Record<IndustryIcon, LucideIcon> = {
  residential: Building,
  commercial: Store,
  corporate: Building2,
  industrial: Factory,
  institutional: GraduationCap,
  retail: ShoppingBag,
};

export const attributeIcons: Record<AttributeIcon, LucideIcon> = {
  shield: ShieldCheck,
  transparency: Eye,
  people: Users,
  technology: Cpu,
  single: LayoutGrid,
  sustainability: Recycle,
};
