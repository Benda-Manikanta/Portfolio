import { ProfileData } from '../types/portfolio';

export const INQUIRY_TOPICS = [
  'Business Collaboration',
  'Strategic Partnership',
  'Business Opportunity',
  'Engineering Services',
  'EPC Partnership',
  'Investor Enquiry',
  'PORT AI COPILOT Early Access',
  'Professional Networking',
  'General Enquiry',
] as const;

const assetBase = import.meta.env.BASE_URL || '/';
const withBase = (path: string) =>
  `${assetBase.endsWith('/') ? assetBase : `${assetBase}/`}${path.replace(/^\/+/, '')}`;

/**
 * Centralized identity, editorial copy, photographs, and public profiles for Manikanta Benda.
 * Keep personal positioning focused on business development, entrepreneurship, and leadership.
 */
export const profileData: ProfileData = {
  name: 'Manikanta Benda',
  monogram: 'MB',
  designation: 'Co-Founder — PORT AI ENGINEERS PRIVATE LIMITED',
  headline: 'Co-Founder | Business Development | Technology & Entrepreneurship',
  location: 'Hyderabad, India',
  email: 'manikanta.benda@portaiengineers.com',
  publicPortfolioUrl: 'https://benda-manikanta.github.io/Portfolio/',
  shareMeta: {
    title: 'Manikanta Benda — Founder & Co-Founder',
    text: 'Explore my professional journey, entrepreneurial work and PORT AI ENGINEERS company profile.',
  },
  siteDomain: undefined,
  // Set to a public PDF path once ready to enable resume download
  resumeUrl: undefined,
  portraitImage: withBase('images/profile.jpg'),
  portraitAlt: 'Formal studio portrait of Manikanta Benda in a navy blazer and white shirt',
  personalImage: withBase('images/personal.jpg'),
  personalAlt: 'Manikanta Benda outdoors near a heritage stone structure and water tank',
  socialProfiles: [
    {
      id: 'tg10x',
      label: 'TG10X',
      href: 'https://tg10x.com/u/manikanta-benda-6623',
      handle: 'tg10x.com/u/manikanta-benda-6623',
      roleLabel: 'Entrepreneur & Professional Network',
      description:
        'Connect with me on TG10X to discuss entrepreneurship, business partnerships, and new commercial initiatives.',
      featured: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/manikanta0320/',
      handle: 'linkedin.com/in/manikanta0320',
      roleLabel: 'Professional Profile',
      description: 'Professional background, company updates, and ongoing connections.',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Benda-Manikanta',
      handle: 'github.com/Benda-Manikanta',
      roleLabel: 'Public Repositories',
      description: 'Public web repositories and technical projects shared openly.',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/mani.____07/',
      handle: '@mani.____07',
      roleLabel: 'Personal Updates',
      description: 'Moments outside formal work, travel, and everyday life.',
    },
  ],
  networking: {
    heading: "Let's Connect & Build Relationships",
    supportingText:
      "I'm always interested in connecting with founders, entrepreneurs, professionals and people working on meaningful business opportunities.",
  },
  home: {
    eyebrow: 'Hyderabad, India',
    heroHeadline: 'Building businesses through relationships, ideas and execution.',
    heroSupport:
      "I'm Manikanta Benda, a co-founder and business-development professional focused on building businesses, developing strategic relationships and turning opportunities into meaningful work.",
    primaryCta: 'Explore My Work',
    secondaryCta: 'About Me',
    tertiaryCta: 'Get in Touch',
    pillarsHeading: 'Where I focus my time',
    pillarsSubheading:
      'My personal focus sits across business development, business strategy, partnerships, and company building.',
    pillars: [
      {
        index: '01',
        title: 'Entrepreneurship & Company Building',
        description:
          'Co-founding and growing PORT AI ENGINEERS PRIVATE LIMITED—turning real market needs into dependable business operations and long-term value.',
      },
      {
        index: '02',
        title: 'Business Development & Strategic Partnerships',
        description:
          'Building steady, trust-based relationships with EPC companies, business owners, and partners to create lasting commercial work.',
      },
      {
        index: '03',
        title: 'Business Strategy & Opportunity Research',
        description:
          'Studying industries, client workflows, and market gaps to identify practical business opportunities.',
      },
      {
        index: '04',
        title: 'Leadership & Business Operations',
        description:
          'Keeping communication clear, delivery well-coordinated, and operating habits consistent across teams and client assignments.',
      },
    ],
    pathwaysHeading: 'Explore the portfolio',
    pathways: [
      {
        index: '01',
        label: 'Personal Profile',
        title: 'About & Philosophy',
        description:
          'My background, entrepreneurial path, business interests, working philosophy, and perspective outside of work.',
        to: '/about',
        cta: 'Read about me',
      },
      {
        index: '02',
        label: 'Experience & Education',
        title: 'Areas of Work & Education',
        description:
          'Responsibilities across business development and client relationships alongside my degree from Aurora Degree & PG College, Osmania University.',
        to: '/experience',
        cta: 'View experience',
      },
      {
        index: '03',
        label: 'Company Profile',
        title: 'PORT AI ENGINEERS PRIVATE LIMITED',
        description:
          'Engineering design capabilities, industries served, engineering software, Innovation & Technology initiatives, and our five-year roadmap.',
        to: '/company',
        cta: 'Explore the company',
      },
      {
        index: '04',
        label: 'Roadmap & Writing',
        title: 'Five-Year Vision & Insights',
        description:
          'Our proposed five-year direction for growing the engineering organization alongside planned writing topics.',
        to: '/roadmap',
        cta: 'View 5-year roadmap',
      },
    ],
  },
  about: {
    eyebrow: 'About',
    title: 'Grounded in technology, focused on building businesses.',
    lead:
      "I'm Manikanta Benda, Co-Founder of PORT AI ENGINEERS PRIVATE LIMITED, based in Hyderabad, India. My work brings together entrepreneurship, business development, and practical business strategy.",
    whoIAm:
      'I approach business with curiosity and patience. With a background in Computer Science and hands-on experience in business development and client communication, I focus on finding practical market opportunities and building lasting working relationships around them.',
    sections: [
      {
        id: 'background',
        index: '01',
        heading: 'Professional Background',
        paragraphs: [
          'After completing my Bachelor of Science (B.Sc. MECS) at Aurora Degree & PG College under Osmania University, I moved directly into commercial and operational work centered on business development, stakeholder communication, and partner coordination.',
          'Working across everyday business conversations taught me how companies earn trust—not through big promises, but by listening carefully, following through reliably, and solving practical day-to-day issues.',
        ],
      },
      {
        id: 'journey',
        index: '02',
        heading: 'Entrepreneurial Journey',
        paragraphs: [
          'Over time, my focus moved from working within established routines to understanding how market opportunities are found, shaped, and turned into independent businesses.',
          'Today, as Co-Founder of PORT AI ENGINEERS PRIVATE LIMITED and through ongoing business-development efforts, I spend my time building relationships with EPC companies and industrial clients, shaping commercial direction, and strengthening operations.',
        ],
      },
      {
        id: 'interests',
        index: '03',
        heading: 'Professional Interests',
        paragraphs: [
          'I enjoy studying business strategy, researching commercial opportunities, building strategic partnerships, and growing organizations that connect technical work with dependable client service.',
          'I am drawn to early-stage challenges where clear positioning, steady execution, and strong relationships determine whether an idea becomes a lasting company.',
        ],
      },
      {
        id: 'philosophy',
        index: '04',
        heading: 'Professional Philosophy',
        paragraphs: [
          'Good business development starts with honesty and fairness. I believe in clear communication, respecting what matters to everyone at the table, and never trading long-term trust for quick wins.',
          'In operations and partnerships alike, I prefer straightforward plans, clear accountability, and steady work that builds value over time.',
        ],
      },
      {
        id: 'ambitions',
        index: '05',
        heading: 'Long-Term Ambitions',
        paragraphs: [
          'Over the long term, I want to help grow PORT AI ENGINEERS PRIVATE LIMITED into a reliable, scalable engineering organization trusted by EPC partners and industrial clients—while continuing to pursue entrepreneurship and meaningful partnerships.',
          'Whether working alongside investors, EPC teams, business owners, or colleagues, I value people who care about building things that hold up over years.',
        ],
      },
    ],
    principles: [
      {
        title: 'Relationships before transactions',
        detail: 'Lasting business results come from real trust and aligned expectations.',
      },
      {
        title: 'Clarity in research',
        detail: 'Understand what a client actually needs before proposing a solution.',
      },
      {
        title: 'Steady execution',
        detail: 'Good ideas matter only when backed by consistent follow-through.',
      },
      {
        title: 'Long-term thinking',
        detail: 'Build solid operating habits rather than chasing short-lived attention.',
      },
    ],
    beyondWork: {
      title: 'Beyond Work',
      subtitle:
        'A look at the curiosity, travel, and personal rhythms outside formal meetings that shape how I think.',
      photoCaption:
        'Stepping away from the desk to observe, reflect, and gather perspective.',
      themes: [
        {
          id: 'entrepreneurship',
          title: 'Entrepreneurship',
          summary:
            'Observing how independent businesses take shape, how operators solve everyday problems, and how early ideas mature.',
          details: [
            'Following founder journeys and how early teams build trust with their first clients.',
            'Collecting business observations for future notes and writing.',
          ],
        },
        {
          id: 'travel',
          title: 'Travel',
          summary:
            'Spending time outdoors and visiting new places to slow down, notice details, and return with clearer perspective.',
          details: [
            'Travel notes and specific places can be added here whenever shared.',
          ],
        },
        {
          id: 'personal-interests',
          title: 'Personal Interests',
          summary:
            'Reading, quiet reflection, conversations with thoughtful people, and paying attention to how businesses and communities grow.',
          details: [
            'Additional personal notes, books, or interests can be added directly in profile data.',
          ],
        },
      ],
    },
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's start a thoughtful conversation.",
    lead:
      'Whether you are exploring an engineering services requirement, EPC partnership, investor conversation, or early access to PORT AI COPILOT, write directly or connect through my profiles.',
    availabilityNote: 'Based in Hyderabad, India · Open to domestic and international conversations.',
    writeANoteTitle: 'Write a Note',
    writeANoteSubtitle:
      'Enquiries are structured for manikanta.benda@portaiengineers.com when paired with a serverless email backend.',
    inquiryTopics: INQUIRY_TOPICS,
  },
};
