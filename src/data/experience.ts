import { ExperienceItem } from '../types/portfolio';

/**
 * Editable professional timeline data.
 *
 * NOTE: Official start/end months and formal titles from earlier roles should be
 * added here only once verified. Current entries avoid unverified dates
 * and keep descriptions focused strictly on business development.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: 'independent-founder',
    organization: 'Independent Ventures & Strategy',
    role: 'Founder & Business Development',
    period: 'Current',
    location: 'Hyderabad, India',
    current: true,
    summary:
      'Leading independent venture exploration, opportunity research, and strategic business development focused on building durable commercial initiatives.',
    focusAreas: [
      'Conducting structured market and opportunity research to identify practical business problems.',
      'Developing strategic partnerships with founders, operators, and prospective commercial stakeholders.',
      'Shaping product direction, positioning, and early go-to-market foundations for new initiatives.',
    ],
  },
  {
    id: 'screative-solutions',
    organization: 'SCreative Software Solutions',
    role: 'Business Development',
    period: 'Prior Experience',
    location: 'Remote',
    summary:
      'Focused on business development, partner ecosystem coordination, and structured operational workflows to support commercial growth.',
    focusAreas: [
      'Supported strategic partner outreach and long-term account relationship management.',
      'Structured reporting and internal coordination workflows across active client engagements.',
      'Collaborated on commercial strategy and new market development.',
    ],
  },
  {
    id: 'prasquare',
    organization: 'Prasquare',
    role: 'Business Development',
    period: 'Prior Experience',
    location: 'Remote',
    summary:
      'Worked on commercial pipeline coordination, client communication, and partnership execution across ongoing business initiatives.',
    focusAreas: [
      'Coordinated end-to-end client communication and stakeholder alignment.',
      'Built structured tracking workflows to support responsive business operations.',
      'Focused on retention and consistent delivery quality across partner relationships.',
    ],
  },
  {
    id: 'intuites',
    organization: 'Intuites',
    role: 'Business Development',
    period: 'Earlier Experience',
    location: 'Remote',
    summary:
      'Contributed to partner network growth, market outreach, and commercial relationship development.',
    focusAreas: [
      'Researched target markets and developed new commercial partner relationships.',
      'Supported full-cycle outreach, proposal coordination, and commercial discussions.',
      'Managed ongoing partner communications and relationship continuity.',
    ],
  },
];
