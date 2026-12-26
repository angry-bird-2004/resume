import {
  Layout,
  Palette,
  Server,
  Wrench,
  GraduationCap,
  Zap,
  Code,
  Globe,
  Briefcase,
  Monitor,
  Layers,
  Sparkles,
  Bug,
  Rocket,
  Shield,
  Database,
  Smartphone,
  Terminal,
} from 'lucide-react';

export const ICON_MAP = {
  Layout,
  Palette,
  Server,
  Wrench,
  GraduationCap,
  Zap,
  Code,
  Globe,
  Briefcase,
  Monitor,
  Layers,
  Sparkles,
  Bug,
  Rocket,
  Shield,
  Database,
  Smartphone,
  Terminal,
};

export const ICON_OPTIONS = Object.keys(ICON_MAP);

export function getIconComponent(iconName, fallback = Layout) {
  return ICON_MAP[iconName] || fallback;
}
