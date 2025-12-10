interface TechBadgeProps {
  tech: string;
  size?: 'sm' | 'md';
}

export default function TechBadge({ tech, size = 'sm' }: TechBadgeProps) {
  const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm';

  return (
    <span
      className={`${sizeClasses} bg-surface-light text-text-muted rounded-full font-medium`}
    >
      {tech}
    </span>
  );
}
