import { Smartphone, Monitor, Globe, Apple } from 'lucide-react';
import type { Platform } from '../../types/project';
import { platformLabels } from '../../types/project';

interface PlatformBadgeProps {
  platform: Platform;
  showLabel?: boolean;
}

const platformIcons: Record<Platform, React.ElementType> = {
  android: Smartphone,
  ios: Smartphone,
  desktop: Monitor,
  web: Globe,
  macos: Apple,
};

const platformBgColors: Record<Platform, string> = {
  android: 'bg-android/20 text-android',
  ios: 'bg-ios/20 text-ios',
  desktop: 'bg-desktop/20 text-desktop',
  web: 'bg-web/20 text-web',
  macos: 'bg-ios/20 text-ios',
};

export default function PlatformBadge({ platform, showLabel = true }: PlatformBadgeProps) {
  const Icon = platformIcons[platform];
  const colorClass = platformBgColors[platform];

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${colorClass}`}
    >
      <Icon className="w-3 h-3" />
      {showLabel && platformLabels[platform]}
    </span>
  );
}
