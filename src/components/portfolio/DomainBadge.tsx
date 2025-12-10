import { Cpu, Building2, Shield, Heart, Music, Cloud } from 'lucide-react';
import type { Domain } from '../../types/project';
import { domainLabels } from '../../types/project';

interface DomainBadgeProps {
  domain: Domain;
  showLabel?: boolean;
}

const domainIcons: Record<Domain, React.ElementType> = {
  hardware: Cpu,
  enterprise: Building2,
  security: Shield,
  health: Heart,
  media: Music,
  saas: Cloud,
};

const domainBgColors: Record<Domain, string> = {
  hardware: 'bg-hardware/20 text-hardware',
  enterprise: 'bg-enterprise/20 text-enterprise',
  security: 'bg-security/20 text-security',
  health: 'bg-health/20 text-health',
  media: 'bg-media/20 text-media',
  saas: 'bg-saas/20 text-saas',
};

export default function DomainBadge({ domain, showLabel = true }: DomainBadgeProps) {
  const Icon = domainIcons[domain];
  const colorClass = domainBgColors[domain];

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${colorClass}`}
    >
      <Icon className="w-3 h-3" />
      {showLabel && domainLabels[domain]}
    </span>
  );
}
