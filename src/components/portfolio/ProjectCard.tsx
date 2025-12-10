import { Link } from 'react-router-dom';
import { ArrowRight, Code2 } from 'lucide-react';
import type { Project } from '../../types/project';
import PlatformBadge from './PlatformBadge';
import DomainBadge from './DomainBadge';
import TechBadge from './TechBadge';

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export default function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <Link
      to={`/portfolio/${project.id}`}
      className={`group block bg-surface rounded-xl border border-border overflow-hidden hover:border-accent/50 transition-all duration-300 ${
        featured ? 'md:col-span-2 lg:col-span-1' : ''
      }`}
    >
      {/* Image placeholder */}
      <div className="aspect-video bg-surface-light relative overflow-hidden">
        {project.heroImage ? (
          <img
            src={project.heroImage}
            alt={project.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Code2 className="w-16 h-16 text-border" />
          </div>
        )}
        {project.isFlagship && (
          <div className="absolute top-3 left-3 px-2 py-1 bg-accent text-background text-xs font-bold rounded">
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Client & Name */}
        <p className="text-text-muted text-sm mb-1">{project.client}</p>
        <h3 className="text-lg font-semibold text-text mb-2 group-hover:text-accent transition-colors">
          {project.name}
        </h3>

        {/* Description */}
        <p className="text-text-muted text-sm mb-4 line-clamp-2">{project.description}</p>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.platforms.slice(0, 3).map((platform) => (
            <PlatformBadge key={platform} platform={platform} />
          ))}
          {project.domains.slice(0, 2).map((domain) => (
            <DomainBadge key={domain} domain={domain} />
          ))}
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, 4).map((tech) => (
            <TechBadge key={tech} tech={tech} />
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-0.5 text-xs text-text-muted">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>

        {/* CTA */}
        <div className="flex items-center text-accent text-sm font-medium group-hover:gap-2 transition-all">
          View Case Study
          <ArrowRight className="w-4 h-4 ml-1" />
        </div>
      </div>
    </Link>
  );
}
