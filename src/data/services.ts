import { ServiceCategory, SoftwareTool } from '../types/portfolio';

/**
 * Confirmed company service capabilities organized by discipline.
 * Uses transparent "Service capabilities" framing without overclaiming full delivery capacity.
 */
export const serviceCategoriesData: ServiceCategory[] = [
  {
    id: 'process-instrumentation',
    index: '01',
    title: 'Process & Instrumentation Engineering',
    subtitle:
      'Foundational diagrams and technical documentation mapping process flow, equipment tags, and control instrumentation.',
    services: [
      {
        name: 'P&ID Engineering',
        description:
          'Piping & Instrumentation Diagrams detailing equipment, line classes, valves, instrumentation loops, and process control references.',
      },
      {
        name: 'PFD Creation',
        description:
          'Clear Process Flow Diagrams outlining primary equipment, process streams, and overall plant flow relationships.',
      },
      {
        name: 'Instrumentation-Related Engineering Documentation',
        description:
          'Instrument tag lists, loop references, control-related diagram updates, and supporting engineering schedules.',
      },
    ],
  },
  {
    id: 'piping-plant',
    index: '02',
    title: 'Piping & Plant Engineering',
    subtitle:
      '2D and 3D engineering design, equipment layout, and fabrication-ready piping drawings offered across company assignments.',
    services: [
      {
        name: '2D Engineering Design',
        description:
          'Accurate 2D technical drawings, schematic drafting, and CAD updates aligned to client project standards.',
      },
      {
        name: '3D Engineering Design',
        description:
          'Spec-driven 3D plant and piping design offered as part of company capabilities for spatial review and layout planning.',
      },
      {
        name: 'Plant Layout',
        description:
          'Plot planning, unit zoning, equipment arrangement, maintenance clearances, and access coordination.',
      },
      {
        name: 'General Arrangement Drawings',
        description:
          'Plan, elevation, and sectional General Arrangement (GA) drawings supporting fabrication and site construction.',
      },
      {
        name: 'Piping Isometric Drawings',
        description:
          'Fabrication-ready piping isometrics and spool sheets with dimensions, weld references, and material callouts.',
      },
    ],
  },
  {
    id: 'review-documentation',
    index: '03',
    title: 'Engineering Review & Documentation',
    subtitle:
      'Design validation, interference checking, material take-offs, and plant safety documentation.',
    services: [
      {
        name: 'Design Validation',
        description:
          'Technical cross-checks across PFDs, P&IDs, equipment lists, and layout drawings to catch inconsistencies early.',
      },
      {
        name: 'Clash Detection',
        description:
          'Reviewing spatial interferences across piping, equipment, and structures prior to fabrication or erection.',
      },
      {
        name: 'Engineering Coordination',
        description:
          'Supporting multi-discipline drawing alignment, markup incorporation, and revision control across project stages.',
      },
      {
        name: 'Material Take-Off (MTO)',
        description:
          'Structured compilation of piping components, fittings, valves, and bulk material quantities from drawings and models.',
      },
      {
        name: 'As-Built Documentation',
        description:
          'Incorporating field redlines, site changes, and legacy sheets into current as-built engineering records.',
      },
      {
        name: 'Fire Evacuation and Safety Drawings',
        description:
          'Clear facility evacuation routes, emergency exit layouts, and safety equipment location drawings.',
      },
    ],
  },
];

/**
 * Expandable software and engineering tools directory.
 * Reflects working technical familiarity in deliverable formats—not vendor partner or reseller status.
 */
export const softwareToolsData: SoftwareTool[] = [
  {
    name: 'AutoCAD',
    category: '2D CAD & Drafting',
    role: '2D engineering drafting, GA drawings, fire evacuation layouts, and legacy CAD conversion.',
  },
  {
    name: 'AutoCAD Plant 3D',
    category: '3D Plant & P&ID',
    role: 'Spec-driven P&IDs, 3D piping layout, equipment arrangement, and isometric/MTO outputs.',
  },
  {
    name: 'SmartPlant P&ID',
    category: 'Intelligent Process Diagrams',
    role: 'Data-linked P&ID authoring, line/tag consistency, and diagram engineering.',
  },
  {
    name: 'AVEVA Diagrams',
    category: 'Process & Schematic Engineering',
    role: 'Intelligent PFD and P&ID authoring for integrated plant engineering deliverables.',
  },
  {
    name: 'Aspen Plus',
    category: 'Process Simulation',
    role: 'Process flowsheet calculations and heat/material balance reference work.',
  },
  {
    name: 'Aspen HYSYS',
    category: 'Process Simulation',
    role: 'Hydrocarbon and chemical process simulation supporting PFD and sizing checks.',
  },
];
