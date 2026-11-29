import { TechnologyInitiative } from '../types/portfolio';

/**
 * Innovation & Technology initiatives within PORT AI ENGINEERS PRIVATE LIMITED.
 *
 * NOTE: Keep product stage labels accurate ('MVP / Beta'). Do not present planned capabilities
 * as commercially launched or proven.
 * Only public-ready initiatives are included below.
 */
export const technologyInitiativesData: TechnologyInitiative[] = [
  {
    id: 'port-ai-copilot',
    name: 'PORT AI COPILOT',
    stage: 'MVP / Beta',
    tagline:
      'An engineering intelligence platform in development to connect engineering documents, drawings, equipment data, revisions, and project knowledge.',
    description:
      'Industrial engineering projects generate thousands of interrelated P&IDs, PFDs, equipment lists, line lists, revisions, and MTO sheets. PORT AI COPILOT is being built by PORT AI ENGINEERS PRIVATE LIMITED as a dedicated engineering intelligence workspace aimed at helping engineers search, cross-check, and trace relationships across project deliverables.',
    capabilityAreas: [
      'Engineering document analysis across project specifications and technical sheets',
      'Drawing review support and structured engineering information extraction',
      'Revision comparison to highlight additions, deletions, and parameter changes',
      'Identification of potential engineering inconsistencies across related documents',
      'Mapping relationships between lines, tags, equipment, and engineering data',
      'Support for Material Take-Off (MTO) related review and verification workflows',
      'Faster engineering knowledge accessibility for project and delivery teams',
    ],
    disclaimer:
      'Development Stage Notice: PORT AI COPILOT is currently in MVP / Beta development. Capabilities listed above represent active product development and pilot-testing areas rather than completed commercial claims.',
  },
];
