import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Users, Target, Zap, User } from 'lucide-react';
import SEO from '../components/common/SEO';

const values = [
  {
    icon: Code2,
    title: 'Technical Excellence',
    description: 'We stay at the cutting edge of technology, mastering new frameworks and patterns to deliver the best solutions.',
  },
  {
    icon: Users,
    title: 'Client Partnership',
    description: 'We work as an extension of your team, deeply understanding your business goals and technical requirements.',
  },
  {
    icon: Target,
    title: 'Quality First',
    description: 'Every line of code is crafted with care. We prioritize maintainability, performance, and reliability.',
  },
  {
    icon: Zap,
    title: 'Efficient Delivery',
    description: 'We leverage modern tools and proven processes to deliver high-quality software on schedule.',
  },
];

const expertise = [
  { area: 'Android Development', years: '10+' },
  { area: 'iOS Development', years: '10+' },
  { area: 'Flutter', years: '5+' },
  { area: 'Enterprise Software', years: '10+' },
];

const teamMembers = [
  { name: 'Vlad Hudnitsky', role: 'System Architect, Full Stack Engineer' },
  { name: 'Svetlana Dedunovich', role: 'Senior Product Manager' },
  { name: 'Andrei Ahibalau', role: 'Senior Mobile Engineer' },
  { name: 'Alex Koblov', role: 'Senior Product Manager' },
  { name: 'Alex Hul', role: 'Senior Business Analyst' },
];

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us"
        description="BearMinds is an IT consultancy specializing in mobile and cross-platform development. Learn about our team, values, and approach to building exceptional software."
      />

      {/* Hero */}
      <section className="py-16 lg:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-text mb-6">
              About BearMinds
            </h1>
            <p className="text-text-muted text-lg">
              We're a team of passionate engineers dedicated to building exceptional
              software. With deep expertise in mobile development, cross-platform
              solutions, and hardware integration, we help companies turn ambitious
              ideas into polished products.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-text mb-6">Our Story</h2>
              <div className="space-y-4 text-text-muted">
                <p>
                  BearMinds was founded with a simple mission: to bridge the gap
                  between cutting-edge technology and real-world business needs.
                  We saw too many projects fail due to poor technical decisions
                  or misaligned priorities.
                </p>
                <p>
                  Over the years, we've worked with startups launching their first
                  products and enterprises modernizing legacy systems. Each project
                  has taught us something new and strengthened our commitment to
                  technical excellence.
                </p>
                <p>
                  Today, we specialize in what we do best: building cross-platform
                  mobile applications, integrating hardware devices, and delivering
                  enterprise-grade solutions that scale.
                </p>
              </div>
            </div>
            <div className="bg-surface rounded-xl p-8 border border-border">
              <h3 className="text-lg font-semibold text-text mb-6">
                Years of Experience
              </h3>
              <div className="space-y-4">
                {expertise.map((item) => (
                  <div key={item.area} className="flex items-center justify-between">
                    <span className="text-text-muted">{item.area}</span>
                    <span className="text-accent font-semibold">{item.years}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">Our Values</h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              These principles guide everything we do, from how we write code
              to how we work with clients.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-6 bg-background rounded-xl border border-border"
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-text mb-2">
                  {value.title}
                </h3>
                <p className="text-text-muted text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-text mb-4">Our Team</h2>
            <p className="text-text-muted max-w-2xl mx-auto">
              Meet the talented people behind BearMinds who bring their expertise
              to every project.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="p-6 bg-surface rounded-xl border border-border text-center"
              >
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-text mb-1">
                  {member.name}
                </h3>
                <p className="text-text-muted text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-text mb-6">Our Approach</h2>
            <div className="space-y-4 text-text-muted text-left">
              <p>
                We believe that great software comes from understanding both the
                technical landscape and the business context. Before writing any
                code, we invest time in understanding your goals, constraints,
                and users.
              </p>
              <p>
                Our development process emphasizes clear communication, iterative
                delivery, and continuous feedback. We work in close collaboration
                with your team, providing regular updates and adapting to changing
                requirements.
              </p>
              <p>
                We're not just developers for hire—we're partners invested in your
                success. We'll push back when we see a better approach and advocate
                for decisions that serve your long-term interests.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-text mb-4">
              Let's Work Together
            </h2>
            <p className="text-text-muted mb-8 max-w-2xl mx-auto">
              Ready to start your next project? We'd love to hear about what
              you're building and explore how we can help.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:bg-accent-hover transition-colors"
            >
              Get in Touch
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
