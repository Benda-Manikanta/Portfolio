export type SocialPlatformId = 'linkedin' | 'github' | 'instagram' | 'tg10x';

export interface SocialProfile {
  id: SocialPlatformId;
  label: string;
  href: string;
  handle: string;
  roleLabel: string;
  description: string;
  featured?: boolean;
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

export interface BeyondWorkTheme {
  id: string;
  title: string;
  summary: string;
  details: string[];
}

export interface ProfileData {
  name: string;
  monogram: string;
  designation: string;
  headline: string;
  location: string;
  email: string;
  /** Permanent public GitHub Pages URL */
  publicPortfolioUrl: string;
  /** Share payload metadata */
  shareMeta: {
    title: string;
    text: string;
  };
  /** Optional confirmed custom domain; leave undefined unless configured */
  siteDomain?: string;
  /** Optional public PDF resume path (e.g. '/resume.pdf') for future activation */
  resumeUrl?: string;
  portraitImage: string;
  portraitAlt: string;
  personalImage: string;
  personalAlt: string;
  socialProfiles: SocialProfile[];
  networking: {
    heading: string;
    supportingText: string;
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
    whoIAm: string;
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
    beyondWork: {
      title: string;
      subtitle: string;
      photoCaption: string;
      themes: BeyondWorkTheme[];
    };
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    availabilityNote: string;
    writeANoteTitle: string;
    writeANoteSubtitle: string;
    inquiryTopics: readonly string[];
  };
}

export interface WorkAreaItem {
  id: string;
  index: string;
  area: string;
  summary: string;
  responsibilities: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  focusLabel: string;
  location: string;
  summary: string;
  focusAreas: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  university: string;
  graduationYear: string;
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

export type CertificationStatus =
  | 'Verified'
  | 'In Progress'
  | 'Not Confirmed';

export interface CompanyCertification {
  id: string;
  name: string;
  code?: string;
  status: CertificationStatus;
  issuer: string;
  scopeSummary: string;
  issuedDate?: string;
  validUntil?: string;
  verificationSource?: string;
  documentUrl?: string;
  imageUrl?: string;
}

export interface CompanyOfferingCategory {
  index: string;
  title: string;
  description: string;
}

export interface EngagementModel {
  title: string;
  description: string;
}

export interface CompanyIndustry {
  id: string;
  name: string;
  context: string;
  typicalWork: string[];
}

export interface CompanyData {
  legalName: string;
  shortName: string;
  positioning: string;
  website: string;
  email: string;
  headquarters: string;
  overview: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
    qualityApproach: string[];
  };
  mission: {
    label: string;
    statement: string;
    note: string;
  };
  vision: {
    label: string;
    statement: string;
    note: string;
  };
  industries: CompanyIndustry[];
  certifications: CompanyCertification[];
  offerings: CompanyOfferingCategory[];
  engagementModels: EngagementModel[];
  investorThesis: {
    heading: string;
    eyebrow: string;
    lead: string;
    pillars: {
      index: string;
      title: string;
      detail: string;
    }[];
  };
}

export interface ServiceItem {
  name: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  services: ServiceItem[];
}

export interface SoftwareTool {
  name: string;
  category: string;
  role: string;
}

export type DevelopmentStage = 'MVP / Beta' | 'Internal Initiative' | 'Research';

export interface TechnologyInitiative {
  id: string;
  name: string;
  stage: DevelopmentStage;
  tagline: string;
  description: string;
  capabilityAreas: string[];
  disclaimer: string;
}

export interface RoadmapStage {
  year: string;
  phaseTitle: string;
  statusLabel: string;
  focusAreas: string[];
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
  industry: string;
  year: string;
  organization?: string;
  summary: string;
  overview: string;
  role: string;
  scopeOfWork: string[];
  engineeringDisciplines: string[];
  toolsAndTechnologies: string[];
  challenges: string[];
  approach: string[];
  deliverables: string[];
  outcome: string[];
  images?: ProjectImage[];
  externalLinks?: ProjectExternalLink[];
}

export type InsightTopic =
  | 'Entrepreneurship'
  | 'Business Development'
  | 'Business Strategy'
  | 'Leadership'
  | 'Building Businesses'
  | 'Professional Growth'
  | 'Technology and Business';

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
