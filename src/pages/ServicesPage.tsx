import { Link } from 'react-router-dom';
import {
  Layers,
  Cpu,
  Cloud,
  ArrowRight,
  CheckCircle,
  Code2,
} from 'lucide-react';
import SEO from '../components/common/SEO';

const services = [
  {
    id: 'cross-platform',
    icon: Layers,
    title: 'Cross-Platform Development',
    description: 'Build once, deploy everywhere with Kotlin Multiplatform and Flutter.',
    longDescription: `We specialize in building cross-platform applications that maintain native performance while maximizing code reuse. Our expertise spans both Kotlin Multiplatform (KMP) and Flutter, allowing us to choose the best tool for each project.`,
    technologies: ['Kotlin Compose Multiplatform', 'Flutter', 'Jetpack Compose', 'SwiftUI', 'Android', 'iOS', 'MacOS'],
    benefits: [
      '70-90% code sharing across platforms',
      'Shared UI/UX across all platforms',
      'Shared business logic and data layer',
      'Reduced development and maintenance costs',
      'Consistent behavior across platforms',
      'Single team for all platforms',
    ],
  },
  {
    id: 'hardware',
    icon: Cpu,
    title: 'Hardware & IoT Integration',
    description: 'Connect your apps to the physical world via Bluetooth and custom protocols.',
    longDescription: `We have deep expertise in connecting mobile applications to hardware devices. From Bluetooth Low Energy communication to custom binary protocols and firmware updates, we handle the entire integration.`,
    technologies: ['BLE', 'Kable', 'Custom Protocols', 'Camera APIs', 'Sensors', 'Firmware OTA'],
    benefits: [
      'Reliable BLE communication',
      'Custom protocol implementation',
      'Firmware update systems',
      'Real-time data streaming',
      'Battery-efficient connections',
      'Cross-platform hardware SDKs',
    ],
  },
  {
    id: 'backend',
    icon: Cloud,
    title: 'Backend & Cloud Services',
    description: 'Scalable backends and cloud integrations for your applications.',
    longDescription: `We build robust backend services and cloud integrations that power your applications. From serverless functions to full API development, we ensure your backend is secure, scalable, and performant.`,
    technologies: ['Firebase', 'Supabase', 'FastAPI', 'Node.js', 'PostgreSQL', 'AI/LLM Integration'],
    benefits: [
      'Serverless and scalable architecture',
      'Real-time data synchronization',
      'Secure authentication systems',
      'AI/ML integration capabilities',
      'Cost-effective cloud solutions',
      'Comprehensive API development',
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Services"
        description="Expert mobile development, cross-platform solutions, hardware integration, and backend services. Kotlin Multiplatform, Flutter, native iOS/Android, BLE, and cloud integrations."
      />

      {/* Hero */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-text mb-6">
              Our Services
            </h1>
            <p className="text-text-muted text-lg">
              We offer comprehensive software development services with deep expertise
              in mobile, cross-platform, and hardware integration. Whatever your
              technical challenge, we have the skills to solve it.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                    <service.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h2 className="text-3xl font-bold text-text mb-4">
                    {service.title}
                  </h2>
                  <p className="text-text-muted mb-6">{service.longDescription}</p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h3 className="text-sm font-medium text-text mb-3">
                      Technologies
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-surface text-text-muted text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`bg-surface rounded-xl p-8 border border-border ${
                    index % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <h3 className="text-lg font-semibold text-text mb-4">
                    Key Benefits
                  </h3>
                  <ul className="space-y-3">
                    {service.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-text-muted">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mx-auto mb-6">
              <Code2 className="w-8 h-8 text-background" />
            </div>
            <h2 className="text-3xl font-bold text-text mb-4">
              Not Sure What You Need?
            </h2>
            <p className="text-text-muted mb-8">
              Let's have a conversation about your project. We'll help you identify
              the best approach and technologies for your specific requirements.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:bg-accent-hover transition-colors"
            >
              Schedule a Consultation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
