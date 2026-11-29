import { ProjectItem } from '../types/portfolio';

/**
 * Confirmed projects and case studies.
 *
 * Add entries only when client/company scope is verified and cleared for public display.
 * Do not include confidential drawings, unapproved client names, or invented outcomes.
 */
export const projectsData: ProjectItem[] = [];

export const projectFramework = [
  {
    index: '01',
    field: 'Project Overview & Industry',
    description: 'Verified context, industrial sector, and high-level engineering or business setting.',
  },
  {
    index: '02',
    field: 'Scope, Disciplines & Tools',
    description: 'Defined scope of work, engineering disciplines involved, and software platforms used.',
  },
  {
    index: '03',
    field: 'Challenges & Approach',
    description: 'Practical technical or coordination challenges and the structured steps taken to resolve them.',
  },
  {
    index: '04',
    field: 'Deliverables & Outcome',
    description: 'Concrete deliverables produced and verified outcomes without fabricated metrics.',
  },
];
