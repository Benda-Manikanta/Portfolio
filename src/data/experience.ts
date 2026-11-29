import { ExperienceItem, WorkAreaItem } from '../types/portfolio';

/**
 * Core areas of professional work and responsibilities.
 * Intentionally structured without employment dates, durations, or unverified job titles.
 */
export const workAreasData: WorkAreaItem[] = [
  {
    id: 'business-development-growth',
    index: '01',
    area: 'Business Development & Expansion',
    summary:
      'Identifying new commercial avenues, expanding client and partner reach, and supporting business growth through steady outreach and follow-through.',
    responsibilities: [
      'Business Development',
      'Business Growth and Expansion',
    ],
  },
  {
    id: 'relationships-stakeholders',
    index: '02',
    area: 'Business Relationships & Stakeholder Engagement',
    summary:
      'Building and maintaining straightforward professional relationships with founders, business owners, clients, and project teams.',
    responsibilities: [
      'Business Relationships',
      'Stakeholder Engagement',
    ],
  },
  {
    id: 'partnerships-opportunity-research',
    index: '03',
    area: 'Opportunity Research & Strategic Partnerships',
    summary:
      'Studying target markets, assessing practical business opportunities, and developing collaborative partnerships built on mutual value.',
    responsibilities: [
      'Opportunity Research',
      'Strategic Partnerships',
    ],
  },
  {
    id: 'operations-communication',
    index: '04',
    area: 'Business Operations & Communication',
    summary:
      'Maintaining organized reporting routines, coordinating proposals, and keeping communication clear across active engagements.',
    responsibilities: [
      'Business Operations',
      'Business Communication',
    ],
  },
];

/**
 * Chronological progression of organizations and initiatives (earliest first, current venture last).
 * Excludes employment dates, joining/leaving dates, durations, and unverified official designations.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: 'intuites',
    organization: 'Intuites',
    focusLabel: 'Business Development & Opportunity Research',
    location: 'On-site',
    summary:
      'Worked on market research, partner outreach, and building initial commercial relationships.',
    focusAreas: [
      'Researched target markets and initiated new partner conversations.',
      'Supported proposal coordination, business discussions, and follow-up communication.',
      'Focused on maintaining steady, reliable partner relationships.',
    ],
  },
  {
    id: 'prasquare',
    organization: 'Prasquare',
    focusLabel: 'Business Development & Stakeholder Engagement',
    location: 'On-site',
    summary:
      'Focused on stakeholder alignment, client communication, and organized commercial coordination across ongoing work.',
    focusAreas: [
      'Maintained regular client communication and consistent follow-through.',
      'Supported structured tracking routines to keep daily business operations responsive.',
      'Contributed to commercial growth and ongoing partner coordination.',
    ],
  },
  {
    id: 'screative-solutions',
    organization: 'SCreative Software Solutions',
    focusLabel: 'Business Development & Operations',
    location: 'On-site',
    summary:
      'Worked across business development, stakeholder engagement, structured reporting, and operational coordination.',
    focusAreas: [
      'Managed partner outreach, business communication, and ongoing relationship continuity.',
      'Organized reporting workflows and coordination across active commercial work.',
      'Contributed to market research and broader partner development.',
    ],
  },
  {
    id: 'port-ai-engineers',
    organization: 'PORT AI ENGINEERS PRIVATE LIMITED',
    focusLabel: 'Co-Founder · Current Venture',
    location: 'Hyderabad, India',
    summary:
      'Co-leading company direction, business development, EPC and client relationships, opportunity research, and commercial operations.',
    focusAreas: [
      'Guiding commercial strategy, positioning, and new business initiatives.',
      'Building strategic partnerships with EPC companies, industrial clients, and collaborators.',
      'Coordinating business operations and supporting steady project execution.',
    ],
  },
];
