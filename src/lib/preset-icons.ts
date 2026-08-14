import {
  Apple,
  Gem,
  Rocket,
  Palette,
  Zap,
  Circle,
  Newspaper,
  Gamepad2,
  CreditCard,
  Bot,
  BarChart3,
  Landmark,
  Shirt,
  Sparkle,
  UtensilsCrossed,
  BedDouble,
  Stethoscope,
  Car,
  Building2,
  Target,
  Shapes,
  FileText,
  type LucideIcon,
} from "lucide-react";
import type { StylePreset } from "@/lib/types";
import type { ClayIconTone } from "@/components/ui/ClayIcon";

export const PRESET_ICONS: Record<StylePreset, LucideIcon> = {
  apple: Apple,
  luxury: Gem,
  startup: Rocket,
  agency: Palette,
  cyberpunk: Zap,
  minimal: Circle,
  editorial: Newspaper,
  gaming: Gamepad2,
  fintech: CreditCard,
  ai: Bot,
  saas: BarChart3,
  architecture: Landmark,
  fashion: Shirt,
  portfolio: Sparkle,
  restaurant: UtensilsCrossed,
  hotel: BedDouble,
  medical: Stethoscope,
  automotive: Car,
  corporate: Building2,
  landing: Target,
  custom: Shapes,
};

export const PRESET_TONES: Record<StylePreset, ClayIconTone> = {
  apple: "plain",
  luxury: "lilac",
  startup: "blue",
  agency: "rose",
  cyberpunk: "lilac",
  minimal: "plain",
  editorial: "peach",
  gaming: "blue",
  fintech: "mint",
  ai: "lilac",
  saas: "blue",
  architecture: "plain",
  fashion: "rose",
  portfolio: "lilac",
  restaurant: "peach",
  hotel: "mint",
  medical: "mint",
  automotive: "blue",
  corporate: "plain",
  landing: "peach",
  custom: "rose",
};

export function presetIcon(key?: string | null): LucideIcon {
  if (key && key in PRESET_ICONS) return PRESET_ICONS[key as StylePreset];
  return FileText;
}

export function presetTone(key?: string | null): ClayIconTone {
  if (key && key in PRESET_TONES) return PRESET_TONES[key as StylePreset];
  return "plain";
}
