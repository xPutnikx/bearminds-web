import type { Project } from '../types/project';

export const projects: Project[] = [
  // ==================== FLAGSHIP PROJECTS ====================
  {
    id: 'profoto',
    name: 'Profoto Control',
    client: 'Profoto',
    description: 'Professional photography lighting control app with advanced camera integration and real-time TTL metering.',
    longDescription: 'A sophisticated mobile application for controlling Profoto professional lighting equipment. Features real-time TTL (Through-The-Lens) metering, GPU-accelerated image processing, and seamless firmware updates over Bluetooth.',
    platforms: ['android', 'ios', 'macos'],
    domains: ['hardware', 'media'],
    technologies: ['Kotlin Multiplatform', 'Kotlin/Native', 'Vulkan', 'Camera2 API', 'BLE', 'Custom Protocol', 'XCFramework'],
    problem: `Professional photographers need precise control over their lighting equipment while shooting. Traditional manual adjustments are time-consuming and can miss critical moments. The challenge was creating a mobile app that could communicate reliably with professional flash units, process camera data in real-time, and provide instant flash intensity calculations.

The technical complexity included building a cross-platform solution that could leverage native camera APIs on both Android and iOS while maintaining a shared codebase for business logic and protocol handling.`,
    solution: `Together with the in-house team, our engineer has developed a Kotlin Multiplatform application with platform-specific camera integrations. The Android version uses Camera2 API with Vulkan for GPU-accelerated image processing, while iOS uses AVFoundation.

Working in close collaboration with in-house firmware and mobile engineers, we contributed significantly to the TTL (Through-The-Lens) metering system that captures pre-flash and post-flash images, analyzes exposure differences in real-time, and calculates optimal flash intensity. We also developed the Triple-Shot feature - a precise flash scheduling solution that can capture flash with 1ms precision in both HSS and Normal modes.

The Kotlin/Native compiler generates iOS XCFrameworks, enabling significant code sharing while maintaining native performance.`,
    features: [
      { icon: 'Zap', title: 'Real-time TTL Metering', description: 'Calculates optimal flash intensity by analyzing pre-flash exposure' },
      { icon: 'Cpu', title: 'Vulkan GPU Processing', description: 'Hardware-accelerated image analysis for instant exposure calculations' },
      { icon: 'Bluetooth', title: 'Custom BLE Protocol', description: 'Reliable two-way communication with professional flash equipment' },
      { icon: 'Camera', title: 'Triple-Shot', description: 'Precise flash scheduling with 1ms accuracy in HSS and Normal modes' },
      { icon: 'Download', title: 'OTA Firmware Updates', description: 'Seamless firmware updates for connected devices over Bluetooth' },
      { icon: 'Layers', title: 'Cross-platform SDK', description: 'Kotlin/Native compiled to XCFramework for iOS, enabling 70%+ code sharing' },
    ],
    technicalHighlights: [
      'Custom TTL metering engine with sub-millisecond response time',
      'Vulkan compute shaders for histogram and exposure analysis',
      'Custom High-Efficiency Low-Latency Bluetooth Communication Protocol',
      'Triple-Shot precise flash scheduling with 1ms accuracy',
      'Multi-flash group support with independent intensity control',
      'Kotlin/Native to XCFramework compilation pipeline',
      'MOKO Resources for shared string localization',
    ],
    metrics: {
      // User to fill in
      crashFreeRate: '99.9%',
      timeline: '18 months',
    },
    heroImage: '/images/profoto-hero.png',
    screenshots: [],
    isFlagship: true,
  },
  {
    id: 'dayforce',
    name: 'Enterprise Workforce Management',
    client: 'Enterprise Client',
    description: 'Enterprise workforce management platform with 60K+ lines of code and custom architectural patterns.',
    longDescription: 'A multi-app Android monorepo containing workforce management applications for both workers (Flex) and employers (OnDemand). Features a custom ComposableData architecture pattern enabling unprecedented testability and reusability.',
    platforms: ['android'],
    domains: ['enterprise'],
    technologies: ['Kotlin', 'Jetpack Compose', 'Koin', 'Realm', 'Firebase', 'Material 3', 'Retrofit'],
    problem: `Dayforce needed to modernize their mobile workforce management solution to handle complex scheduling, time tracking, and shift management for both workers and employers. The existing solution was difficult to maintain, had limited test coverage, and couldn't keep up with rapid feature development demands.

The challenge was building a scalable architecture that could support multiple apps with shared code, enable near-complete test coverage, and allow rapid iteration without compromising code quality.`,
    solution: `We designed and implemented a custom "ComposableData" architecture pattern that separates UI rendering from data transformation. This pattern enables DataBuilder classes to be tested independently of the Compose runtime, achieving 95%+ test coverage on business logic.

The monorepo structure allows code sharing between the Flex (worker) and OnDemand (employer) applications while maintaining app-specific customizations. We built a library of 455+ reusable Compose components that enforce design consistency across both apps.

The architecture uses MVIC (Model-View-Intent-Contract) with type-safe event handling and strict unidirectional data flow.`,
    features: [
      { icon: 'Users', title: 'Dual-App Platform', description: 'Separate apps for workers (Flex) and employers (OnDemand) with shared codebase' },
      { icon: 'LayoutGrid', title: '455+ Compose Components', description: 'Extensive library of reusable, tested UI components' },
      { icon: 'TestTube', title: '95%+ Test Coverage', description: 'ComposableData pattern enables testing business logic without Compose runtime' },
      { icon: 'Calendar', title: 'Advanced Scheduling', description: 'Shift management, time tracking, and workforce coordination' },
      { icon: 'Shield', title: 'Enterprise Security', description: 'Secure credential storage, encrypted preferences, biometric auth' },
      { icon: 'Globe', title: 'Multi-language Support', description: 'Lokalise integration with runtime language switching' },
    ],
    technicalHighlights: [
      'Custom ComposableData pattern for testable UI architecture',
      'MVIC contracts with type-safe State/Event/Effect handling',
      'Koin dependency injection with feature-scoped modules',
      'Realm database with offline-first sync strategy',
      '60,000+ lines of Kotlin across the monorepo',
      'Detekt custom rules for code quality enforcement',
    ],
    metrics: {
      codeLines: '60,000+',
      components: '455+',
      crashFreeRate: '99.8%',
    },
    heroImage: '/images/dayforce-hero.png',
    screenshots: [],
    isFlagship: true,
  },
  {
    id: 'lit-connect',
    name: 'LIT Connect',
    client: 'LIT Systems',
    description: 'Professional light measurement app with 7-layer BLE communication architecture and 98% code sharing across platforms.',
    longDescription: 'A Kotlin Multiplatform application for professional cinematographers and photographers to control and receive measurements from LIT Systems light meters. Features precise Lux, CCT, and spectrum measurements via a sophisticated BLE protocol stack. Achieved remarkable 98% code sharing between Android and iOS/macOS.',
    platforms: ['android', 'ios', 'macos'],
    domains: ['hardware'],
    technologies: ['Kotlin Multiplatform', 'Compose Multiplatform', 'Kable', 'BLE', 'Custom Protocol', 'Firebase', 'Room'],
    problem: `LIT Systems developed precision light metering hardware for professional cinematographers but needed a mobile companion app that could reliably communicate with their devices, display real-time measurements, and handle firmware updates.

The challenge was implementing a robust BLE communication stack that could handle the precision requirements of professional lighting measurement, support multiple measurement modes (Illuminance, Cine, Photo, Spectrum), and work reliably across Android, iOS, and macOS.`,
    solution: `We architected a 7-layer communication stack from BLE transport up to application logic, ensuring clean separation of concerns and testability at each layer. The stack includes custom Pico packets (≤64 bytes) for low-latency measurements and Extended packets (up to 4GB) for firmware updates.

Using Kotlin Multiplatform with Compose Multiplatform, we achieved significant code sharing across all platforms while leveraging the Kable library for consistent BLE operations.

The type-safe capability system ensures that device features are only accessible when the device is in the correct state, preventing invalid operations and improving reliability.`,
    features: [
      { icon: 'Layers', title: '7-Layer Architecture', description: 'Clean separation from BLE transport to application logic' },
      { icon: 'Activity', title: '6 Measurement Modes', description: 'Illuminance, Cine, Photo, Photo Flash, Color Temperature, Spectrum' },
      { icon: 'Bluetooth', title: 'Custom Binary Protocol', description: 'Pico packets for speed, Extended packets for large transfers' },
      { icon: 'Download', title: 'Firmware Updates', description: 'Reliable OTA updates with progress tracking and verification' },
      { icon: 'Smartphone', title: 'Cross-Platform', description: 'Native experience on Android, iOS, and macOS from shared code' },
      { icon: 'Lock', title: 'Type-Safe Capabilities', description: 'Device features gated by connection state for reliability' },
    ],
    technicalHighlights: [
      '7-layer communication architecture with clean interfaces',
      'Custom Pico (≤64 bytes) and Extended (up to 4GB) packet formats',
      'BSD checksum validation for Pico packets',
      'ACK/NACK handshaking for Extended packets',
      'Type-safe capability system preventing invalid operations',
      'Kable library for cross-platform BLE consistency',
    ],
    metrics: {
      timeline: '12 months',
      crashFreeRate: '99.9%',
      codeSharing: '98%',
    },
    heroImage: '/images/lit-hero.png',
    screenshots: [],
    isFlagship: true,
  },

  // ==================== SECONDARY PROJECTS ====================
  {
    id: 'audiobookify',
    name: 'HearBook',
    client: 'BearMinds',
    description: 'Cross-platform audiobook player with 80% code sharing and platform-specific audio engines.',
    longDescription: 'A Kotlin Multiplatform audiobook player supporting Android, iOS, and Desktop with chapter-aware navigation, custom audio metadata parsing, and extensive localization. Built from idea to launch in just 1.5 months.',
    platforms: ['android', 'ios', 'desktop'],
    domains: ['media'],
    technologies: ['Kotlin Multiplatform', 'Compose Multiplatform', 'ExoPlayer', 'AVFoundation', 'SQLDelight', 'Koin'],
    problem: 'Users wanted a unified audiobook experience across all their devices with seamless library management and chapter-aware playback.',
    solution: 'Built a KMP application with platform-specific audio engines (ExoPlayer/AVFoundation/JavaFX) and a custom metadata parser supporting MP3, M4A, M4B, FLAC, and OGG formats.',
    features: [
      { icon: 'Headphones', title: 'Multi-Platform Playback', description: 'Native audio engines on each platform' },
      { icon: 'BookOpen', title: 'Chapter Navigation', description: 'Smart chapter detection and navigation' },
      { icon: 'Database', title: 'Library Management', description: 'SQLDelight-powered offline library' },
    ],
    technicalHighlights: [
      '80% code sharing across platforms',
      'Custom audio metadata parser (ID3v2, MP4 atoms, Vorbis)',
      'Background playback with system notifications',
    ],
    heroImage: '/images/audiobookify-hero.png',
    screenshots: [],
    isFlagship: false,
  },
  {
    id: 'passkeep',
    name: 'PassKeep',
    client: 'BearMinds',
    description: 'Secure offline password manager with cross-platform sync, biometric authentication, and 1M+ users.',
    longDescription: 'An in-house built password manager that grew from idea to 1M+ users. Built entirely with Kotlin Multiplatform for Android, iOS, and macOS, featuring offline-first architecture, hardware-backed encryption, and intuitive UX designed through extensive market research and user feedback.',
    platforms: ['android', 'ios', 'macos'],
    domains: ['security'],
    technologies: ['Kotlin Multiplatform', 'Compose Multiplatform', 'AES-256 Encryption', 'Biometrics', 'Keychain/Keystore'],
    problem: `The password manager market is dominated by subscription-based services that require cloud connectivity. Many users prefer a simpler, offline-first solution that keeps their sensitive data entirely on their devices without monthly fees.

We identified this gap through extensive market research and competitor analysis, focusing on users who prioritize privacy and simplicity over cloud features.`,
    solution: `Built a complete password manager from scratch using Kotlin Multiplatform, achieving seamless code sharing across Android, iOS, and macOS. The app emphasizes:

- Intuitive UX refined through user feedback and A/B testing
- Military-grade AES-256 encryption with hardware-backed key storage
- Offline-first architecture with optional encrypted sync
- Clean, modern UI built with Compose Multiplatform

The product-market fit was validated through iterative releases and user analytics, leading to organic growth to 1M+ downloads.`,
    features: [
      { icon: 'Lock', title: 'AES-256 Encryption', description: 'Military-grade encryption protecting all your data' },
      { icon: 'Fingerprint', title: 'Biometric Auth', description: 'Face ID, Touch ID, and fingerprint for quick access' },
      { icon: 'Shield', title: 'Hardware Security', description: 'Keys stored in Secure Enclave and Android Keystore' },
      { icon: 'Smartphone', title: 'Cross-Platform', description: 'Seamless experience on Android, iOS, and macOS' },
      { icon: 'TrendingUp', title: '1M+ Users', description: 'Organic growth through product-market fit' },
      { icon: 'Wand2', title: 'Password Generator', description: 'Create strong, unique passwords instantly' },
    ],
    technicalHighlights: [
      'Kotlin Multiplatform with Compose Multiplatform UI',
      'Hardware-backed encryption using platform secure storage',
      'Offline-first architecture with optional sync',
      'Extensive UX research and A/B testing',
      'Built in 1 month from idea to App Store launch',
    ],
    metrics: {
      users: '1M+',
      timeline: '1 month',
    },
    heroImage: '/images/passkeep-hero.png',
    screenshots: [],
    isFlagship: false,
  },
  {
    id: 'appmeta',
    name: 'AppMeta',
    client: 'BearMinds',
    description: 'SaaS platform for App Store submission management with AI-powered ASO content generation.',
    longDescription: 'A full-featured web application for managing iOS app submissions, including ASO optimization, screenshot management, and direct App Store Connect integration.',
    platforms: ['web'],
    domains: ['saas'],
    technologies: ['React', 'TypeScript', 'Vite', 'Supabase', 'Edge Functions', 'Tailwind CSS'],
    problem: 'App developers needed a streamlined way to manage App Store submissions across multiple localizations.',
    solution: 'Built a React SPA with Supabase backend featuring AI content generation, screenshot templates, and direct App Store Connect API integration.',
    features: [
      { icon: 'Store', title: 'App Store Integration', description: 'Direct API connection to App Store Connect' },
      { icon: 'Wand2', title: 'AI Content Generation', description: 'GPT-powered ASO content and translations' },
      { icon: 'Image', title: 'Screenshot Templates', description: 'Device frames and text overlay editor' },
    ],
    technicalHighlights: [
      'Supabase Edge Functions for Apple API',
      'Real-time collaboration via Supabase',
      'JWT token generation for Apple API auth',
    ],
    heroImage: '/images/appmeta-hero.png',
    screenshots: [],
    isFlagship: false,
  },
  {
    id: 'labworks',
    name: 'Labworks',
    client: 'BearMinds',
    description: 'Health platform with AI-powered biomarker analysis and personalized recommendations.',
    longDescription: 'A comprehensive health optimization platform that analyzes blood test results using LLMs and provides personalized health recommendations.',
    platforms: ['android', 'ios', 'web'],
    domains: ['health'],
    technologies: ['Flutter', 'FastAPI', 'LangChain', 'GPT-4', 'Firebase', 'Next.js'],
    problem: 'Users struggled to understand their blood test results and needed actionable health insights.',
    solution: 'Built a multi-platform app with LLM-powered biomarker extraction from PDF reports and personalized recommendation generation.',
    features: [
      { icon: 'FileSearch', title: 'PDF Analysis', description: 'Extract biomarkers from uploaded blood test PDFs' },
      { icon: 'Brain', title: 'AI Interpretation', description: 'GPT-4 powered health insights and recommendations' },
      { icon: 'TrendingUp', title: 'Progress Tracking', description: 'Monitor biomarkers over time with visualizations' },
    ],
    technicalHighlights: [
      'LangChain pipelines for structured LLM output',
      'Parallel PDF page processing for speed',
      'Stripe subscription integration',
    ],
    heroImage: '/images/labworks-hero.png',
    screenshots: [],
    isFlagship: false,
  },
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(project => project.id === id);
};

export const getFlagshipProjects = (): Project[] => {
  return projects.filter(project => project.isFlagship);
};

export const getSecondaryProjects = (): Project[] => {
  return projects.filter(project => !project.isFlagship);
};

export const getAllTechnologies = (): string[] => {
  const techSet = new Set<string>();
  projects.forEach(project => {
    project.technologies.forEach(tech => techSet.add(tech));
  });
  return Array.from(techSet).sort();
};
