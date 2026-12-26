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
};

export const ICON_OPTIONS = Object.keys(ICON_MAP);

export function getIconComponent(iconName, fallback = Layout) {
  return ICON_MAP[iconName] || fallback;
}
