import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle,
  Lightbulb,
  Target,
  TrendingUp,
  Users,
  BarChart3,
  Rocket,
  Search,
  TestTube,
  Sparkles,
} from 'lucide-react';
import SEO from '../components/common/SEO';

const productManagers = [
  {
    name: 'Svetlana Dedunovich',
    role: 'Senior Product Manager',
    background: 'Spotify / H&M',
    expertise: 'Scaled apps from 0 to 1M+ users',
    highlights: [
      'Led product strategy for consumer-facing apps with millions of users',
      'Expert in data-driven decision making and A/B testing',
      'Deep experience in e-commerce and music streaming domains',
    ],
  },
  {
    name: 'Alex Koblov',
    role: 'Senior Product Manager',
    background: 'Game Development',
    expertise: 'Grew mobile games from 1M to 100M+ users',
    highlights: [
      'Proven track record of finding product-market fit',
      'Expert in user acquisition and retention strategies',
      'Deep understanding of monetization and engagement',
    ],
  },
];

const services = [
  {
    id: 'market-research',
    icon: Search,
    title: 'Market Research',
    description: 'Understand your market before you build.',
    longDescription: `We conduct thorough market research to identify opportunities, understand competitive landscapes, and validate your product concept before significant investment. Our data-driven approach minimizes risk and maximizes your chances of success.`,
    deliverables: ['Competitive Analysis', 'Market Sizing', 'User Personas', 'Opportunity Assessment'],
    benefits: [
      'Identify market gaps and opportunities',
      'Understand competitor strengths and weaknesses',
      'Define target audience with precision',
      'Validate assumptions with real data',
      'Reduce risk of building the wrong product',
      'Inform go-to-market strategy',
    ],
  },
  {
    id: 'product-market-fit',
    icon: Target,
    title: 'Product-Market Fit',
    description: 'Build something people actually want.',
    longDescription: `Finding product-market fit is the difference between success and failure. We help you iterate rapidly, gather user feedback, and refine your product until it resonates deeply with your target audience. Our proven methodology has helped multiple products reach 1M+ users.`,
    deliverables: ['MVP Definition', 'User Feedback Loops', 'Iteration Roadmap', 'PMF Metrics'],
    benefits: [
      'Rapid iteration cycles',
      'Direct user feedback integration',
      'Data-driven feature prioritization',
      'Clear success metrics',
      'Reduced time to market',
      'Higher user retention rates',
    ],
  },
  {
    id: 'ux-optimization',
    icon: Sparkles,
    title: 'UX Research & Optimization',
    description: 'Create experiences users love.',
    longDescription: `Great products are built on great user experiences. We conduct user research, usability testing, and UX audits to ensure your product is intuitive, engaging, and delightful to use. Every interaction is optimized for conversion and retention.`,
    deliverables: ['User Research', 'Usability Testing', 'UX Audit', 'Interaction Design'],
    benefits: [
      'Improved user satisfaction',
      'Higher conversion rates',
      'Reduced support requests',
      'Increased user engagement',
      'Better retention metrics',
      'Competitive differentiation',
    ],
  },
  {
    id: 'ab-testing',
    icon: TestTube,
    title: 'A/B Testing & Analytics',
    description: 'Make decisions backed by data.',
    longDescription: `Stop guessing and start knowing. We implement robust analytics and A/B testing frameworks that give you clear insights into user behavior. Every product decision is validated with real data, ensuring continuous improvement.`,
    deliverables: ['Analytics Setup', 'A/B Test Framework', 'Experiment Design', 'Results Analysis'],
    benefits: [
      'Data-driven decision making',
      'Continuous product improvement',
      'Reduced feature risk',
      'Clear ROI on changes',
      'User behavior insights',
      'Optimized conversion funnels',
    ],
  },
  {
    id: 'growth-strategy',
    icon: TrendingUp,
    title: 'Growth Strategy',
    description: 'Scale from zero to millions.',
    longDescription: `Growth doesn't happen by accident. We develop comprehensive growth strategies that combine product optimization, user acquisition, and retention tactics. Our team has scaled products from zero to over 1 million users.`,
    deliverables: ['Growth Roadmap', 'Acquisition Strategy', 'Retention Playbook', 'Viral Mechanics'],
    benefits: [
      'Sustainable user growth',
      'Optimized acquisition costs',
      'Improved retention rates',
      'Viral growth mechanics',
      'Clear growth metrics',
      'Scalable growth engine',
    ],
  },
];

const caseStudies = [
  {
    name: 'PassKeep',
    result: '1M+ users',
    timeline: '1 month to launch',
    description: 'From idea to 1M+ downloads through focused market research and product-market fit optimization.',
  },
  {
    name: 'HearBook',
    result: 'Cross-platform success',
    timeline: '1.5 months to launch',
    description: 'Rapid development and launch of audiobook player across Android, iOS, and Desktop.',
  },
  {
    name: 'AppMeta',
    result: 'SaaS launch',
    timeline: '2 weeks to MVP',
    description: 'Ultra-fast MVP development for App Store optimization platform.',
  },
];

export default function ProductPage() {
  return (
    <>
      <SEO
        title="Product"
        description="Expert product management services including market research, product-market fit, UX optimization, A/B testing, and growth strategy. Scale your product from 0 to 1M+ users."
      />

      {/* Hero */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-text mb-6">
              Product Strategy & Growth
            </h1>
            <p className="text-text-muted text-lg mb-8">
              Build products people love. Our experienced product managers have helped
              scale applications from zero to millions of users at companies like
              Spotify, H&M, and leading game studios.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
                <TrendingUp className="w-4 h-4" />
                1M+ Users Scaled
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
                <Rocket className="w-4 h-4" />
                8+ Years Experience
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-medium">
                <BarChart3 className="w-4 h-4" />
                Data-Driven Approach
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Managers */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">Our Product Experts</h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Senior product managers with proven track records at world-class companies.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {productManagers.map((pm) => (
              <div
                key={pm.name}
                className="bg-surface rounded-xl p-8 border border-border"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Users className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-text">{pm.name}</h3>
                    <p className="text-accent font-medium">{pm.role}</p>
                    <p className="text-text-muted text-sm">Previously at {pm.background}</p>
                  </div>
                </div>
                <p className="text-text font-medium mb-4">{pm.expertise}</p>
                <ul className="space-y-2">
                  {pm.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-text-muted text-sm">
                      <CheckCircle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">What We Offer</h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Comprehensive product services to take your idea from concept to scale.
            </p>
          </div>

          <div className="space-y-16">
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
                  <h3 className="text-2xl font-bold text-text mb-4">
                    {service.title}
                  </h3>
                  <p className="text-text-muted mb-6">{service.longDescription}</p>

                  {/* Deliverables */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-text mb-3">
                      Deliverables
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.deliverables.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 bg-background text-text-muted text-sm rounded-full border border-border"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`bg-background rounded-xl p-8 border border-border ${
                    index % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <h4 className="text-lg font-semibold text-text mb-4">
                    Key Benefits
                  </h4>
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

      {/* Case Studies */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">Proven Results</h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Products we've built and scaled using our product methodology.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study) => (
              <div
                key={study.name}
                className="bg-surface rounded-xl p-6 border border-border"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-text">{study.name}</h3>
                  <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
                    {study.timeline}
                  </span>
                </div>
                <div className="text-2xl font-bold text-accent mb-3">{study.result}</div>
                <p className="text-text-muted text-sm">{study.description}</p>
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
              <Lightbulb className="w-8 h-8 text-background" />
            </div>
            <h2 className="text-3xl font-bold text-text mb-4">
              Ready to Build Your Next Product?
            </h2>
            <p className="text-text-muted mb-8">
              Let's discuss your product vision. Whether you're validating an idea,
              looking to find product-market fit, or ready to scale, we can help.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:bg-accent-hover transition-colors"
            >
              Start a Conversation
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
