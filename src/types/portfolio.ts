export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
}

export interface PathwayItem {
  index: string;
  label: string;
  title: string;
  description: string;
  to: string;
  cta: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  headline: string;
  location: string;
  coordinates: string;
  email: string;
  isEmailPlaceholder: boolean;
  domain: string;
  portraitImage?: string;
  portraitAlt?: string;
  links: {
    linkedin: SocialLink;
    github: SocialLink;
  };
  home: {
    eyebrow: string;
    heroHeadline: string;
    heroSupport: string;
    primaryCta: string;
    secondaryCta: string;
    tertiaryCta: string;
    pillarsHeading: string;
    pillarsSubheading: string;
    pillars: PillarItem[];
    pathwaysHeading: string;
    pathways: PathwayItem[];
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    sections: {
      id: string;
      index: string;
      heading: string;
      paragraphs: string[];
    }[];
    principles: {
      title: string;
      detail: string;
    }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    availabilityNote: string;
    inquiryTopics: string[];
  };
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  focusAreas: string[];
  /** Optional field for confirmed notes or context without inventing unverified metrics */
  note?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  location: string;
  notes?: string[];
}

export type VentureStatus = 'Active' | 'In Development' | 'Advisory' | 'Past';

export interface VentureItem {
  id: string;
  name: string;
  tagline: string;
  role: string;
  status: VentureStatus;
  year: string;
  location?: string;
  summary: string;
  focusAreas: string[];
  website?: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectExternalLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  organization?: string;
  summary: string;
  description: string;
  role: string;
  objectives: string[];
  approach: string[];
  outcomes: string[];
  images?: ProjectImage[];
  externalLinks?: ProjectExternalLink[];
}

export type InsightTopic =
  | 'Entrepreneurship'
  | 'Business Development'
  | 'Business Strategy'
  | 'Building Companies'
  | 'Leadership'
  | 'Professional Growth';

export interface InsightTopicMeta {
  name: InsightTopic;
  description: string;
}

export interface InsightArticle {
  id: string;
  slug: string;
  title: string;
  topic: InsightTopic;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  sections: {
    heading?: string;
    paragraphs: string[];
  }[];
}
