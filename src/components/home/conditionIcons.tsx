import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Apple,
  Bone,
  Brain,
  Cloud,
  Eye,
  Flame,
  HeartPulse,
  Moon,
  Scale,
  Waves,
  Zap,
} from "lucide-react";
import type { QualifyingConditionIcon } from "@/data/conditions";

export const qualifyingConditionIconMap: Record<QualifyingConditionIcon, LucideIcon> = {
  activity: Activity,
  heartPulse: HeartPulse,
  eye: Eye,
  brain: Brain,
  zap: Zap,
  bone: Bone,
  waves: Waves,
  moon: Moon,
  cloud: Cloud,
  flame: Flame,
  scale: Scale,
  apple: Apple,
};