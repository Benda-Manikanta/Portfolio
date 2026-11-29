import { ProjectItem } from '../types/portfolio';

/**
 * Confirmed projects showcase data.
 *
 * Only add confirmed, publicly shareable projects here.
 * The ProjectShowcase and ProjectDetail components automatically support:
 * - title, category, year, organization, summary
 * - description, role, objectives, approach, outcomes
 * - images (optional gallery) and externalLinks (optional links)
 *
 * Example entry:
 * {
 *   id: 'project-1',
 *   slug: 'strategic-market-expansion',
 *   title: 'Regional Partner Expansion Framework',
 *   category: 'Business Strategy',
 *   year: '2025',
 *   organization: 'Independent Initiative',
 *   summary: 'Concise one-line overview for the collapsed project header.',
 *   description: 'Detailed explanation of the business context and scope.',
 *   role: 'Strategy & Business Development Lead',
 *   objectives: ['Identify viable regional partners', 'Establish structured outreach cadence'],
 *   approach: ['Mapped target organizations', 'Built clear partnership proposals'],
 *   outcomes: ['Documented repeatable partner onboarding workflow'],
 *   images: [
 *     { src: '/images/projects/example.jpg', alt: 'Project artifact', caption: 'Optional caption' }
 *   ],
 *   externalLinks: [
 *     { label: 'View Documentation', url: 'https://example.com' }
 *   ],
 * }
 */
export const projectsData: ProjectItem[] = [];

export const projectFramework = [
  {
    index: '01',
    field: 'My Role',
    description: 'Ownership scope across strategy, business development, partner coordination, and execution.',
  },
  {
    index: '02',
    field: 'Objectives',
    description: 'Specific commercial, operational, or market goals defined at the outset of an initiative.',
  },
  {
    index: '03',
    field: 'Approach',
    description: 'Research methodology, relationship strategy, and execution steps taken in practice.',
  },
  {
    index: '04',
    field: 'Outcomes',
    description: 'Verified deliverables, learnings, and business progress achieved without inflated claims.',
  },
];
