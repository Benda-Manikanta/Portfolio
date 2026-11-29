import { VentureItem } from '../types/portfolio';

/**
 * Approved public ventures and business initiatives.
 *
 * Add new entries below as ventures are approved for public disclosure.
 * Note: Exclude unapproved or restricted initiatives from this public list.
 *
 * Example entry:
 * {
 *   id: 'venture-slug',
 *   name: 'Venture Name',
 *   tagline: 'Concise description of the business focus.',
 *   role: 'Founder',
 *   status: 'Active',
 *   year: '2026',
 *   location: 'Hyderabad, India',
 *   summary: 'Clear, grounded overview of what the initiative builds and who it serves.',
 *   focusAreas: ['Business Strategy', 'Strategic Partnerships', 'Product Development'],
 *   website: 'https://example.com',
 * }
 */
export const venturesData: VentureItem[] = [];

export const ventureThesis = [
  {
    index: '01',
    title: 'Problem-First Opportunity Research',
    description:
      'Every initiative starts by observing real commercial bottlenecks, customer workflows, and unmet operational needs rather than chasing trends.',
  },
  {
    index: '02',
    title: 'Partnership-Led Distribution',
    description:
      'Early traction comes from direct relationships with early adopters, industry operators, and trusted strategic partners.',
  },
  {
    index: '03',
    title: 'Sustainable Unit Economics',
    description:
      'Prioritizing clarity on value creation, pricing discipline, and practical execution over premature scale.',
  },
];
