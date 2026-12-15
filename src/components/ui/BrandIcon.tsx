import {
  Award,
  Bot,
  Workflow,
  BrainCircuit,
  Cloud,
  Code2,
  GitBranch,
  Globe2,
  Handshake,
  Layers,
  Lightbulb,
  Maximize2,
  Palette,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Terminal,
  TrendingUp,
  Users,
} from "lucide-react";

const ICON_MAP = {
  Palette,
  Code2,
  Layers,
  Cloud,
  TrendingUp,
  Terminal,
  ShoppingBag,
  GitBranch,
  ShieldCheck,
  BrainCircuit,
  Globe2,
  Shield,
  Maximize2,
  Users,
  Lightbulb,
  Handshake,
  Award,
  Bot,
  Workflow,
} as const;

export type IconName = keyof typeof ICON_MAP;

interface BrandIconProps {
  name: IconName;
  size?: number;
  className?: string;
}

export function BrandIcon({ name, size = 20, className }: BrandIconProps) {
  const Icon = ICON_MAP[name];
  return <Icon size={size} className={className} aria-hidden="true" />;
}
