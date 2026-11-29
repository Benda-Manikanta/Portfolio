import { CompanyData } from '../types/portfolio';

/**
 * Verified company profile data for PORT AI ENGINEERS PRIVATE LIMITED.
 *
 * Only verified credentials corroborated on https://portaiengineers.com are marked Verified:
 * - ISO 9001:2015 (Quality Management System, /blogs/iso-9001-2015/)
 * - Startup India Recognition (Certificate DIPP265006, /blogs/startup-certified/)
 * Do not add unverified credentials until supporting documentation is confirmed.
 */
export const companyData: CompanyData = {
  legalName: 'PORT AI ENGINEERS PRIVATE LIMITED',
  shortName: 'Port AI Engineers',
  positioning: 'Advanced Engineering Powered by AI',
  website: 'https://portaiengineers.com',
  email: 'contact@portaiengineers.com',
  headquarters: 'Hyderabad, Telangana, India',
  overview: {
    eyebrow: 'Company Profile',
    title: 'PORT AI ENGINEERS PRIVATE LIMITED',
    lead:
      'An industrial plant engineering and CAD services company based in Hyderabad, India—combining engineering discipline, clear documentation, and internal software tools to support industrial projects.',
    paragraphs: [
      'PORT AI ENGINEERS PRIVATE LIMITED works on industrial plant engineering design, process diagrams, piping layouts, and fabrication-ready CAD deliverables for engineering teams, industrial facilities, and EPC contractors.',
      'Industrial engineering projects often run into delays when drawings, revisions, equipment lists, and material take-offs sit in separate files across multiple disciplines. Our work focuses on dependable engineering delivery paired with software tools we are building to help teams connect and check project information faster.',
      'We keep delivery practical through organized drawing reviews, ISO 9001:2015 quality processes, and steady communication—while building long-term working relationships with engineering firms, EPC contractors, and industrial operators.',
    ],
    qualityApproach: [
      'Structured drafting and design reviews aligned with ISO 9001:2015 Quality Management System principles.',
      'Clear coordination across P&IDs, PFDs, 3D design files, general arrangement drawings, and piping isometrics.',
      'Practical focus on accuracy, revision tracking, and dependable communication at each stage.',
    ],
  },
  mission: {
    label: 'Mission',
    statement:
      'Deliver dependable engineering services through technical expertise, quality processes, steady collaboration, and practical technology.',
    note: 'Core commitment across our engineering and CAD services work.',
  },
  vision: {
    label: 'Vision (Long-Term Direction)',
    statement:
      'Build a scalable engineering organization with strong EPC relationships, broader engineering capabilities, and technology-enabled delivery.',
    note: 'Long-term direction guiding our five-year roadmap.',
  },
  industries: [
    {
      id: 'oil-gas',
      name: 'Oil & Gas',
      context:
        'Upstream, midstream, and downstream facilities that require strict process safety compliance and clear piping specifications.',
      typicalWork: [
        'P&ID and PFD documentation',
        '3D piping design and clash detection',
        'Isometric drawings and Material Take-Offs (MTO)',
      ],
    },
    {
      id: 'petrochemical',
      name: 'Petrochemical',
      context:
        'Multi-unit process plants where spatial layout, line lists, and equipment arrangement accuracy matter across every discipline.',
      typicalWork: [
        'Plant layout and General Arrangement (GA) drawings',
        'Spec-driven 3D piping design',
        'As-built documentation and revision checks',
      ],
    },
    {
      id: 'power-plants',
      name: 'Power Plants',
      context:
        'Thermal, co-generation, and balance-of-plant facilities requiring organized piping layouts and safety drawings.',
      typicalWork: [
        'Balance-of-plant piping and GA drawings',
        'Piping isometrics and MTO deliverables',
        'Fire evacuation and safety drawings',
      ],
    },
    {
      id: 'pharmaceutical',
      name: 'Pharmaceutical',
      context:
        'Clean-process manufacturing plants requiring clear utility routing, process mapping, and current as-built records.',
      typicalWork: [
        'Process flow diagrams and utility P&IDs',
        'Equipment layout and 2D/3D engineering design',
        'As-built CAD conversion and documentation updates',
      ],
    },
    {
      id: 'chemical-processing',
      name: 'Chemical Processing',
      context:
        'Batch and continuous chemical plants balancing piping specifications, safety clearances, and brownfield modifications.',
      typicalWork: [
        'P&ID engineering and design validation',
        '3D engineering design and clash checks',
        'Safety and fire evacuation layouts',
      ],
    },
    {
      id: 'food-beverage',
      name: 'Food & Beverage',
      context:
        'Process lines and packaging plants requiring organized floor space planning and clear utility routing.',
      typicalWork: [
        'Plant layout and General Arrangement drawings',
        '2D and 3D process utility drafting',
        'MTO preparation and as-built documentation',
      ],
    },
    {
      id: 'industrial-equipment',
      name: 'Industrial Equipment',
      context:
        'Skid-mounted units, pressure vessels, and packaged equipment needing clear fabrication and interface drawings.',
      typicalWork: [
        '2D and 3D equipment design and GA drawings',
        'Skid piping layouts and isometric drawings',
        'Design validation and engineering coordination',
      ],
    },
    {
      id: 'manufacturing',
      name: 'Manufacturing',
      context:
        'Production facilities planning new layouts, plant expansions, or digitization of legacy paper drawings.',
      typicalWork: [
        '2D CAD conversion and plant layout drafting',
        'Utility routing and clash detection',
        'Fire evacuation and facility safety plans',
      ],
    },
  ],
  certifications: [
    {
      id: 'iso-9001-2015',
      name: 'ISO 9001:2015 — Quality Management System',
      code: 'ISO 9001:2015',
      status: 'Verified',
      issuer: 'Quality Management System Certification (Published May 2025)',
      scopeSummary:
        'Covers Hyderabad operations across Engineering Design Services, Technical Consultancy, Project Management Support, Manpower Support, and Allied Engineering Services.',
      verificationSource: 'https://portaiengineers.com/blogs/iso-9001-2015/',
    },
    {
      id: 'startup-india',
      name: 'Startup India Recognition',
      code: 'Certificate No. DIPP265006',
      status: 'Verified',
      issuer: 'Department for Promotion of Industry and Internal Trade (DPIIT), Government of India',
      scopeSummary: 'Officially recognized under Startup India in the Design Industry sector.',
      issuedDate: '01-06-2026',
      validUntil: '04-05-2036',
      verificationSource: 'https://portaiengineers.com/blogs/startup-certified/',
    },
  ],
  offerings: [
    {
      index: '01',
      title: 'Engineering Design Services',
      description:
        'Process flow diagrams, P&ID engineering, plant layouts, general arrangement drawings, and 2D/3D engineering design.',
    },
    {
      index: '02',
      title: 'Engineering Documentation & Conversion',
      description:
        'Converting legacy drawings and PDFs into CAD files, piping isometrics, Material Take-Offs (MTO), and as-built records.',
    },
    {
      index: '03',
      title: 'Design Review & Validation',
      description:
        'Checking drawing consistency, spatial clearances, clash detection across 3D files, and technical review.',
    },
    {
      index: '04',
      title: 'Engineering Coordination & Project Support',
      description:
        'Supporting multi-discipline drawing alignment, revision tracking, and steady coordination across engineering teams.',
    },
    {
      index: '05',
      title: 'Technology-Enabled Engineering Solutions',
      description:
        'Developing PORT AI COPILOT (MVP/Beta) to help engineering teams connect drawings, revisions, equipment details, and MTO workflows.',
    },
  ],
  engagementModels: [
    {
      title: 'Project-Based Engineering Assignments',
      description:
        'Defined engineering and CAD deliverable scopes with clear milestones and technical reviews.',
    },
    {
      title: 'Dedicated Engineering Support',
      description:
        'Ongoing engineering and drafting capacity aligned to a client’s CAD standards and workflows.',
    },
    {
      title: 'Engineering Documentation Assignments',
      description:
        'Focused conversion, as-built updates, fire evacuation drawings, and MTO packages.',
    },
    {
      title: 'Long-Term EPC Collaboration',
      description:
        'Multi-project working relationships with EPC contractors seeking reliable drafting and engineering support.',
    },
    {
      title: 'Strategic Business Partnerships',
      description:
        'Joint delivery and commercial alliances with engineering firms, industrial consultants, and complementary partners.',
    },
    {
      title: 'Technology-Product Evaluation & Early Access',
      description:
        'Early workflow testing and practical feedback for PORT AI COPILOT (MVP/Beta) with engineering and EPC teams.',
    },
  ],
  investorThesis: {
    eyebrow: 'Investor & Partner Brief',
    heading: 'Building the Future of Engineering',
    lead:
      'PORT AI ENGINEERS PRIVATE LIMITED is built on two practical ideas: operate a dependable engineering services business today while developing software tools that solve everyday information bottlenecks inside engineering projects.',
    pillars: [
      {
        index: '01',
        title: 'Grounded in Ongoing Engineering Demand',
        detail:
          'Industrial plants across Oil & Gas, Petrochemical, Power, Pharma, Chemical, and Manufacturing regularly need accurate P&IDs, piping layouts, 3D engineering designs, isometrics, and as-built records.',
      },
      {
        index: '02',
        title: 'Solving Fragmented Project Information',
        detail:
          'Engineering teams spend significant hours cross-checking scattered PDFs, drawing revisions, line lists, and material take-offs. Daily project work gives us direct insight into where these delays happen.',
      },
      {
        index: '03',
        title: 'Long-Term EPC Partnership Opportunity',
        detail:
          'EPC companies look for reliable, quality-managed engineering partners who follow their CAD standards and deliver steadily across multi-year projects.',
      },
      {
        index: '04',
        title: 'Scalable Delivery + Practical Innovation',
        detail:
          'Services build client relationships and practical operating experience, while PORT AI COPILOT (MVP/Beta) is being developed alongside real engineering workflows to support future scalability.',
      },
    ],
  },
};
