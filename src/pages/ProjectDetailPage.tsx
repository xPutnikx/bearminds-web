import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Zap,
  Cpu,
  Bluetooth,
  Download,
  Layers,
  Camera,
  Users,
  LayoutGrid,
  TestTube,
  Calendar,
  Shield,
  Globe,
  Activity,
  Lock,
  Smartphone,
  Monitor,
  Headphones,
  BookOpen,
  Database,
  Fingerprint,
  Music,
  FileText,
  Store,
  Wand2,
  Image,
  FileSearch,
  Brain,
  TrendingUp,
  Code2,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import PlatformBadge from '../components/portfolio/PlatformBadge';
import DomainBadge from '../components/portfolio/DomainBadge';
import TechBadge from '../components/portfolio/TechBadge';
import { getProjectById } from '../data/projects';

// Icon mapping for feature icons
const iconMap: Record<string, React.ElementType> = {
  Zap,
  Cpu,
  Bluetooth,
  Download,
  Layers,
  Camera,
  Users,
  LayoutGrid,
  TestTube,
  Calendar,
  Shield,
  Globe,
  Activity,
  Lock,
  Smartphone,
  Monitor,
  Headphones,
  BookOpen,
  Database,
  Fingerprint,
  Music,
  FileText,
  Store,
  Wand2,
  Image,
  FileSearch,
  Brain,
  TrendingUp,
  Code2,
};

export default function ProjectDetailPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const project = projectId ? getProjectById(projectId) : undefined;

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  return (
    <>
      <SEO
        title={`${project.name} - Case Study`}
        description={project.description}
      />

      {/* Back link */}
      <div className="bg-surface border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/portfolio"
            className="inline-flex items-center text-text-muted hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Portfolio
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12 lg:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-accent font-medium mb-2">{project.client}</p>
              <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
                {project.name}
              </h1>
              <p className="text-text-muted text-lg mb-6">
                {project.longDescription}
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.platforms.map((platform) => (
                  <PlatformBadge key={platform} platform={platform} />
                ))}
                {project.domains.map((domain) => (
                  <DomainBadge key={domain} domain={domain} />
                ))}
              </div>

              {/* Links */}
              <div className="flex flex-wrap gap-4">
                {project.appStoreUrl && (
                  <a
                    href={project.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-background border border-border rounded-lg text-text hover:border-accent transition-colors"
                  >
                    App Store
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                )}
                {project.playStoreUrl && (
                  <a
                    href={project.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-background border border-border rounded-lg text-text hover:border-accent transition-colors"
                  >
                    Play Store
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                )}
                {project.websiteUrl && (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 bg-background border border-border rounded-lg text-text hover:border-accent transition-colors"
                  >
                    Website
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                )}
              </div>
            </div>

            {/* Hero image placeholder */}
            <div className="aspect-video bg-background rounded-xl border border-border overflow-hidden">
              {project.heroImage ? (
                <img
                  src={project.heroImage}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Code2 className="w-24 h-24 text-border" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Metrics */}
      {project.metrics && Object.keys(project.metrics).length > 0 && (
        <section className="py-12 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {project.metrics.users && (
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">
                    {project.metrics.users}
                  </div>
                  <div className="text-text-muted text-sm">Users</div>
                </div>
              )}
              {project.metrics.crashFreeRate && (
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">
                    {project.metrics.crashFreeRate}
                  </div>
                  <div className="text-text-muted text-sm">Crash-Free Rate</div>
                </div>
              )}
              {project.metrics.rating && (
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">
                    {project.metrics.rating}
                  </div>
                  <div className="text-text-muted text-sm">App Store Rating</div>
                </div>
              )}
              {project.metrics.timeline && (
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">
                    {project.metrics.timeline}
                  </div>
                  <div className="text-text-muted text-sm">Development Time</div>
                </div>
              )}
              {project.metrics.codeLines && (
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">
                    {project.metrics.codeLines}
                  </div>
                  <div className="text-text-muted text-sm">Lines of Code</div>
                </div>
              )}
              {project.metrics.components && (
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">
                    {project.metrics.components}
                  </div>
                  <div className="text-text-muted text-sm">Components</div>
                </div>
              )}
              {project.metrics.codeSharing && (
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-1">
                    {project.metrics.codeSharing}
                  </div>
                  <div className="text-text-muted text-sm">Code Sharing</div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Problem & Solution */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-text mb-4">The Challenge</h2>
              <div className="text-text-muted whitespace-pre-line">
                {project.problem}
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-text mb-4">Our Solution</h2>
              <div className="text-text-muted whitespace-pre-line">
                {project.solution}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-text mb-8 text-center">
            Key Features
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.features.map((feature) => {
              const Icon = iconMap[feature.icon] || Code2;
              return (
                <div
                  key={feature.title}
                  className="p-6 bg-background rounded-xl border border-border"
                >
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold text-text mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-muted text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technical Highlights */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-text mb-8 text-center">
            Technical Highlights
          </h2>
          <div className="max-w-3xl mx-auto">
            <ul className="space-y-4">
              {project.technicalHighlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                  </div>
                  <span className="text-text-muted">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-text mb-8 text-center">
            Technologies Used
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {project.technologies.map((tech) => (
              <TechBadge key={tech} tech={tech} size="md" />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-8 md:p-12 border border-accent/20 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-text mb-4">
              Interested in a Similar Project?
            </h2>
            <p className="text-text-muted mb-6 max-w-2xl mx-auto">
              Let's discuss how we can help you build something amazing.
              We'd love to hear about your project.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:bg-accent-hover transition-colors"
            >
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
