import { Link } from 'react-router-dom';
import { Code2, Github, Linkedin, Mail } from 'lucide-react';

const footerLinks = {
  company: [
    { to: '/about', label: 'About Us' },
    { to: '/portfolio', label: 'Portfolio' },
    { to: '/services', label: 'Services' },
    { to: '/contact', label: 'Contact' },
  ],
  services: [
    { to: '/services#mobile', label: 'Mobile Development' },
    { to: '/services#cross-platform', label: 'Cross-Platform' },
    { to: '/services#hardware', label: 'Hardware Integration' },
    { to: '/services#backend', label: 'Backend & Cloud' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Code2 className="w-6 h-6 text-background" />
              </div>
              <span className="text-xl font-bold text-text">
                Bear<span className="text-accent">Minds</span>
              </span>
            </Link>
            <p className="text-text-muted text-sm mb-4">
              Expert mobile & cross-platform development. Building exceptional software since 2015.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="mailto:vlad@bearminds.com"
                className="text-text-muted hover:text-accent transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-text font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-text-muted text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-text font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-text-muted text-sm hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-text font-semibold mb-4">Get in Touch</h3>
            <p className="text-text-muted text-sm mb-4">
              Ready to start your next project? Let's talk about how we can help.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-4 py-2 bg-accent text-background font-medium rounded-lg hover:bg-accent-hover transition-colors text-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-sm">
            &copy; {new Date().getFullYear()} BearMinds. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy" className="text-text-muted hover:text-accent transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-text-muted hover:text-accent transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
