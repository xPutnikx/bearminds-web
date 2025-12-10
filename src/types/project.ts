export type Platform = 'android' | 'ios' | 'desktop' | 'web' | 'macos';
export type Domain = 'hardware' | 'enterprise' | 'security' | 'health' | 'media' | 'saas';

export interface ProjectFeature {
  icon: string;
  title: string;
  description: string;
}

export interface ProjectMetrics {
  users?: string;
  crashFreeRate?: string;
  rating?: string;
  timeline?: string;
  codeLines?: string;
  components?: string;
  codeSharing?: string;
}

export interface Project {
  id: string;
  name: string;
  client: string;
  clientLogo?: string;
  description: string;
  longDescription: string;

  // Categorization
  platforms: Platform[];
  domains: Domain[];
  technologies: string[];

  // Content
  problem: string;
  solution: string;
  features: ProjectFeature[];
  technicalHighlights: string[];

  // Metrics (user fills in)
  metrics?: ProjectMetrics;

  // Links
  appStoreUrl?: string;
  playStoreUrl?: string;
  websiteUrl?: string;

  // Media
  heroImage: string;
  screenshots: string[];

  // Display
  isFlagship: boolean;
}

export const platformLabels: Record<Platform, string> = {
  android: 'Android',
  ios: 'iOS',
  desktop: 'Desktop',
  web: 'Web',
  macos: 'macOS',
};

export const domainLabels: Record<Domain, string> = {
  hardware: 'Hardware/IoT',
  enterprise: 'Enterprise',
  security: 'Security',
  health: 'Health',
  media: 'Media',
  saas: 'SaaS',
};

export const platformColors: Record<Platform, string> = {
  android: 'bg-android',
  ios: 'bg-ios',
  desktop: 'bg-desktop',
  web: 'bg-web',
  macos: 'bg-ios',
};

export const domainColors: Record<Domain, string> = {
  hardware: 'bg-hardware',
  enterprise: 'bg-enterprise',
  security: 'bg-security',
  health: 'bg-health',
  media: 'bg-media',
  saas: 'bg-saas',
};
