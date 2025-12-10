import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

const defaultTitle = 'BearMinds - Expert Mobile & Cross-Platform Development';
const defaultDescription = 'Professional IT consultancy specializing in Kotlin Multiplatform, Flutter, native mobile development, and hardware integration. Building exceptional software for enterprise and consumer products.';

export default function SEO({ title, description, image, url }: SEOProps) {
  const pageTitle = title ? `${title} | BearMinds` : defaultTitle;
  const pageDescription = description || defaultDescription;
  const pageImage = image || '/og-image.png';
  const pageUrl = url || window.location.href;

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />

      {/* Open Graph */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={pageImage} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:type" content="website" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDescription} />
      <meta name="twitter:image" content={pageImage} />
    </Helmet>
  );
}
