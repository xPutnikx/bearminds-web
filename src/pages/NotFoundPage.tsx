import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import SEO from '../components/common/SEO';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" />

      <section className="min-h-[70vh] flex items-center justify-center py-16">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="text-8xl font-bold text-accent mb-4">404</div>
          <h1 className="text-2xl font-bold text-text mb-4">Page Not Found</h1>
          <p className="text-text-muted mb-8">
            Sorry, the page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-6 py-3 bg-accent text-background font-semibold rounded-lg hover:bg-accent-hover transition-colors"
            >
              <Home className="w-5 h-5 mr-2" />
              Go Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center px-6 py-3 border border-border text-text font-semibold rounded-lg hover:bg-surface-light transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Go Back
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
