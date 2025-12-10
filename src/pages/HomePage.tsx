import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Layers,
  Cpu,
  Cloud,
  Code2,
  CheckCircle,
  Rocket,
  Clock,
} from 'lucide-react';
import SEO from '../components/common/SEO';
import ProjectCard from '../components/portfolio/ProjectCard';
import { getFlagshipProjects, getProjectById } from '../data/projects';

const services = [
  {
    icon: Layers,
    title: 'Cross-Platform Development',
    description: 'Kotlin Multiplatform & Flutter solutions with 70-90% code sharing across iOS, Android, and Desktop.',
  },
  {
    icon: Cpu,
    title: 'Hardware & IoT Integration',
    description: 'BLE communication, custom protocols, firmware updates, and sensor integration.',
  },
  {
    icon: Cloud,
    title: 'Backend & Cloud',
    description: 'Firebase, Supabase, FastAPI, and AI/LLM integration for modern backends.',
  },
];

const technologies = [
  'Kotlin Compose Multiplatform',
  'Jetpack Compose',
  'Flutter',
  'SwiftUI',
  'BLE',
  'Camera',
  'Firebase',
  'Supabase',
  'ReactJS',
  'Python',
  'Langchain',
];

const platformsList = ['iOS', 'Android', 'Web', 'MacOS'];

const bearmindsProducts = [
  { id: 'passkeep', name: 'PassKeep', timeline: '1 month' },
  { id: 'audiobookify', name: 'HearBook', timeline: '1.5 months' },
  { id: 'appmeta', name: 'AppMeta', timeline: '2 weeks' },
];

const stats = [
  { value: '13+', label: 'Years Experience' },
  { value: '50+', label: 'Projects Delivered' },
  { value: '99.9%', label: 'Crash-Free Rate' },
  { value: '5', label: 'Platforms Supported' },
];

export default function HomePage() {
  const flagshipProjects = getFlagshipProjects();

  return (
    <>
      <SEO />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-text mb-6 animate-fade-in">
              Building{' '}
              <span className="gradient-text">Exceptional Software</span>{' '}
              for Mobile & Beyond
            </h1>
            <p className="text-lg md:text-xl text-text-muted mb-8 animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Expert IT consultancy specializing in cross-platform mobile development,
              hardware integration, and enterprise solutions. We turn complex challenges
              into elegant, performant applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:bg-accent-hover transition-colors"
              >
                View Our Work
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 border border-border text-text font-semibold rounded-lg hover:bg-surface-light transition-colors"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-accent mb-1">
                  {stat.value}
                </div>
                <div className="text-text-muted text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
              What We Do
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              We specialize in building high-quality software across multiple platforms,
              with deep expertise in mobile development and hardware integration.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="p-6 bg-background rounded-xl border border-border hover:border-accent/50 transition-colors"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">
                  {service.title}
                </h3>
                <p className="text-text-muted text-sm">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/services"
              className="inline-flex items-center text-accent font-medium hover:gap-2 transition-all"
            >
              Learn More About Our Services
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Our Clients */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
              Our Clients
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Explore our flagship projects showcasing expertise in enterprise software,
              hardware integration, and cross-platform development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {flagshipProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/portfolio"
              className="inline-flex items-center text-accent font-medium hover:gap-2 transition-all"
            >
              View All Projects
              <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* BearMinds Products */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
              BearMinds Products
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Products built in-house from idea to launch in record time, demonstrating our rapid delivery capabilities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {bearmindsProducts.map((product) => {
              const project = getProjectById(product.id);
              if (!project) return null;
              return (
                <div key={product.id} className="relative">
                  <ProjectCard project={project} />
                  <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-accent text-background text-xs font-bold rounded-full">
                    <Clock className="w-3.5 h-3.5" />
                    {product.timeline}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
              <Rocket className="w-4 h-4" />
              From idea to launch in under 2 months
            </div>
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
              Technologies We Master
            </h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              We stay at the cutting edge of mobile and cross-platform development,
              using the best tools for each project.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-surface border border-border rounded-full text-text font-medium hover:border-accent/50 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="text-center">
            <h3 className="text-sm font-medium text-text-muted mb-4 uppercase tracking-wider">
              Platforms
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {platformsList.map((platform) => (
                <span
                  key={platform}
                  className="px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent font-medium"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-8 md:p-12 border border-accent/20">
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mx-auto mb-6">
                <Code2 className="w-8 h-8 text-background" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
                Ready to Build Something Amazing?
              </h2>
              <p className="text-text-muted mb-8">
                Let's discuss your project and explore how we can help you achieve your goals.
                We're always excited to take on new challenges.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:bg-accent-hover transition-colors"
                >
                  Start a Conversation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-6 text-text-muted text-sm">
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Free consultation
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  Quick response
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-accent" />
                  No obligation
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
