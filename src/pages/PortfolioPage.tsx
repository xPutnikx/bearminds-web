import { useState, useMemo, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, X } from 'lucide-react';
import SEO from '../components/common/SEO';
import ProjectCard from '../components/portfolio/ProjectCard';
import { projects, getAllTechnologies } from '../data/projects';
import type { Platform, Domain } from '../types/project';
import { platformLabels, domainLabels } from '../types/project';

const platforms: Platform[] = ['android', 'ios', 'desktop', 'web', 'macos'];
const domains: Domain[] = ['hardware', 'enterprise', 'security', 'health', 'media', 'saas'];

type FilterType = 'platform' | 'domain' | 'technology';

interface DropdownFilterProps {
  label: string;
  options: { value: string; label: string }[];
  selected: string[];
  onToggle: (value: string) => void;
}

function DropdownFilter({ label, options, selected, onToggle }: DropdownFilterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors ${
          selected.length > 0
            ? 'border-accent bg-accent/10 text-accent'
            : 'border-border bg-surface text-text-muted hover:border-accent/50'
        }`}
      >
        <span className="text-sm font-medium">{label}</span>
        {selected.length > 0 && (
          <span className="px-1.5 py-0.5 bg-accent text-background text-xs font-bold rounded">
            {selected.length}
          </span>
        )}
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-56 bg-surface border border-border rounded-lg shadow-lg z-50 py-2 max-h-64 overflow-y-auto">
          {options.map((option) => (
            <button
              key={option.value}
              onClick={() => onToggle(option.value)}
              className={`w-full px-4 py-2 text-left text-sm transition-colors flex items-center justify-between ${
                selected.includes(option.value)
                  ? 'bg-accent/10 text-accent'
                  : 'text-text-muted hover:bg-background hover:text-text'
              }`}
            >
              {option.label}
              {selected.includes(option.value) && (
                <div className="w-2 h-2 bg-accent rounded-full" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PortfolioPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const allTechnologies = useMemo(() => getAllTechnologies(), []);

  // Get active filters from URL
  const activePlatforms = searchParams.get('platforms')?.split(',').filter(Boolean) || [];
  const activeDomains = searchParams.get('domains')?.split(',').filter(Boolean) || [];
  const activeTechnologies = searchParams.get('technologies')?.split(',').filter(Boolean) || [];

  const hasActiveFilters = activePlatforms.length > 0 || activeDomains.length > 0 || activeTechnologies.length > 0;

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesPlatform =
        activePlatforms.length === 0 ||
        activePlatforms.some((p) => project.platforms.includes(p as Platform));

      const matchesDomain =
        activeDomains.length === 0 ||
        activeDomains.some((d) => project.domains.includes(d as Domain));

      const matchesTechnology =
        activeTechnologies.length === 0 ||
        activeTechnologies.some((t) => project.technologies.includes(t));

      return matchesPlatform && matchesDomain && matchesTechnology;
    });
  }, [activePlatforms, activeDomains, activeTechnologies]);

  // Toggle filter
  const toggleFilter = (type: FilterType, value: string) => {
    const params = new URLSearchParams(searchParams);
    const key = `${type}s`;
    const current = params.get(key)?.split(',').filter(Boolean) || [];

    if (current.includes(value)) {
      const updated = current.filter((v) => v !== value);
      if (updated.length > 0) {
        params.set(key, updated.join(','));
      } else {
        params.delete(key);
      }
    } else {
      params.set(key, [...current, value].join(','));
    }

    setSearchParams(params);
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchParams(new URLSearchParams());
  };

  const platformOptions = platforms.map((p) => ({ value: p, label: platformLabels[p] }));
  const domainOptions = domains.map((d) => ({ value: d, label: domainLabels[d] }));
  const techOptions = allTechnologies.map((t) => ({ value: t, label: t }));

  return (
    <>
      <SEO
        title="Portfolio"
        description="Explore our portfolio of mobile, cross-platform, and enterprise software projects. From hardware integration to AI-powered applications."
      />

      {/* Header */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
              Our Portfolio
            </h1>
            <p className="text-text-muted max-w-2xl mx-auto">
              Explore our work across different platforms, domains, and technologies.
              Each project represents our commitment to quality and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-4 border-b border-border sticky top-16 bg-background z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <DropdownFilter
              label="Platform"
              options={platformOptions}
              selected={activePlatforms}
              onToggle={(v) => toggleFilter('platform', v)}
            />
            <DropdownFilter
              label="Domain"
              options={domainOptions}
              selected={activeDomains}
              onToggle={(v) => toggleFilter('domain', v)}
            />
            <DropdownFilter
              label="Technology"
              options={techOptions}
              selected={activeTechnologies}
              onToggle={(v) => toggleFilter('technology', v)}
            />

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1 px-3 py-2 text-text-muted hover:text-accent text-sm transition-colors"
              >
                <X className="w-4 h-4" />
                Clear all
              </button>
            )}
          </div>

          {/* Active filters pills */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mt-3">
              {activePlatforms.map((p) => (
                <span
                  key={p}
                  onClick={() => toggleFilter('platform', p)}
                  className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full cursor-pointer hover:bg-accent/20 flex items-center gap-1"
                >
                  {platformLabels[p as Platform]}
                  <X className="w-3 h-3" />
                </span>
              ))}
              {activeDomains.map((d) => (
                <span
                  key={d}
                  onClick={() => toggleFilter('domain', d)}
                  className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full cursor-pointer hover:bg-accent/20 flex items-center gap-1"
                >
                  {domainLabels[d as Domain]}
                  <X className="w-3 h-3" />
                </span>
              ))}
              {activeTechnologies.map((t) => (
                <span
                  key={t}
                  onClick={() => toggleFilter('technology', t)}
                  className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full cursor-pointer hover:bg-accent/20 flex items-center gap-1"
                >
                  {t}
                  <X className="w-3 h-3" />
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 text-text-muted text-sm">
            Showing {filteredProjects.length} of {projects.length} projects
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-text-muted mb-4">
                No projects match your current filters.
              </p>
              <button
                onClick={clearFilters}
                className="text-accent font-medium hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
