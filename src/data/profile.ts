import { ProfileData } from '../types/portfolio';

/**
 * Centralized identity, editorial copy, and public links for Manikanta Benda.
 * Update email, portraitImage, or section copy here without modifying page components.
 */
export const profileData: ProfileData = {
  name: 'Manikanta Benda',
  monogram: 'MB',
  headline: 'Founder | Business Development | Technology & Entrepreneurship',
  location: 'Hyderabad, India',
  coordinates: '17.3850° N, 78.4867° E',
  // Professional email placeholder — update to your active custom domain inbox when ready.
  email: 'contact@manikantabenda.online',
  isEmailPlaceholder: true,
  domain: 'manikantabenda.online',
  // Optional: drop an image in /public/images/portrait.jpg and set portraitImage: '/images/portrait.jpg'
  portraitImage: undefined,
  portraitAlt: 'Manikanta Benda',
  links: {
    linkedin: {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/manikanta0320/',
      handle: 'linkedin.com/in/manikanta0320',
    },
    github: {
      label: 'GitHub',
      href: 'https://github.com/Benda-Manikanta',
      handle: 'github.com/Benda-Manikanta',
    },
  },
  home: {
    eyebrow: 'Hyderabad, India · Founder & Business Development',
    heroHeadline: 'Building businesses through relationships, ideas and execution.',
    heroSupport:
      "I'm Manikanta Benda, a founder and business-development professional focused on building businesses, developing strategic relationships and turning opportunities into meaningful work.",
    primaryCta: 'Explore my work',
    secondaryCta: 'About me',
    tertiaryCta: 'Get in touch',
    pillarsHeading: 'Where I focus my time',
    pillarsSubheading:
      'My work sits at the intersection of commercial strategy, technology, and hands-on venture building.',
    pillars: [
      {
        index: '01',
        title: 'Entrepreneurship & Venture Building',
        description:
          'Turning early concepts into structured initiatives through market validation, clear positioning, and patient execution.',
      },
      {
        index: '02',
        title: 'Business Development & Partnerships',
        description:
          'Cultivating trust-based relationships with founders, decision-makers, and partners to unlock durable commercial growth.',
      },
      {
        index: '03',
        title: 'Business Strategy & Opportunity Research',
        description:
          'Studying industries, customer workflows, and commercial dynamics to spot practical problems worth solving.',
      },
      {
        index: '04',
        title: 'Product & Business Execution',
        description:
          'Bridging technical understanding with commercial reality so products and services serve real operational needs.',
      },
    ],
    pathwaysHeading: 'Explore the portfolio',
    pathways: [
      {
        index: '01',
        label: 'Background',
        title: 'About & Philosophy',
        description:
          'Personal context on my background in Computer Science, transition toward entrepreneurship, and how I approach business.',
        to: '/about',
        cta: 'Read about me',
      },
      {
        index: '02',
        label: 'Track Record',
        title: 'Experience & Education',
        description:
          'An overview of my professional experience across business development alongside academic grounding from Osmania University.',
        to: '/experience',
        cta: 'View timeline',
      },
      {
        index: '03',
        label: 'Initiatives',
        title: 'Ventures & Projects',
        description:
          'Structured spaces for approved company initiatives, confirmed project breakdowns, and ongoing work.',
        to: '/ventures',
        cta: 'View ventures',
      },
      {
        index: '04',
        label: 'Writing',
        title: 'Editorial Insights',
        description:
          'A dedicated publication index for forthcoming notes on entrepreneurship, partnerships, and company building.',
        to: '/insights',
        cta: 'Explore insights',
      },
    ],
  },
  about: {
    eyebrow: 'About',
    title: 'Grounded in technology, driven by business building.',
    lead:
      "I'm Manikanta Benda, based in Hyderabad, India. My work brings together a foundation in computer science with practical experience in business development, strategic partnerships, and entrepreneurship.",
    sections: [
      {
        id: 'background',
        index: '01',
        heading: 'Professional Background',
        paragraphs: [
          'After completing my undergraduate studies in Computer Science at Osmania University, I moved directly into commercial and operational roles focused on business development and partner coordination.',
          'Working closely with organizations, clients, and cross-functional teams taught me how businesses actually earn trust—not through polished decks, but through consistent follow-through, attentive listening, and solving tangible operational friction.',
        ],
      },
      {
        id: 'journey',
        index: '02',
        heading: 'Entrepreneurial Journey',
        paragraphs: [
          'Over time, my curiosity naturally shifted from executing within existing playbooks toward questioning how opportunities are found, shaped, and turned into independent businesses.',
          'Today, my focus is on building ventures and commercial initiatives from the ground up—identifying where real customer value lies, assembling the right relationships around an idea, and establishing disciplined systems for growth.',
        ],
      },
      {
        id: 'interests',
        index: '03',
        heading: 'Business Interests',
        paragraphs: [
          'I spend much of my energy studying business strategy, opportunity research, product-led growth, and long-horizon partnership models across technology-enabled services and software.',
          'I am particularly drawn to early-stage problems where clarity of thought, relationship depth, and steady commercial execution make the decisive difference.',
        ],
      },
      {
        id: 'philosophy',
        index: '04',
        heading: 'Working Philosophy',
        paragraphs: [
          'Good business development is built on credibility and alignment. I believe in straightforward communication, respecting the time and priorities of everyone at the table, and avoiding short-term tactics that erode long-term trust.',
          'When evaluating any partnership or initiative, I prefer simple structures, clear ownership, and steady compounding progress over unnecessary complexity.',
        ],
      },
      {
        id: 'ambitions',
        index: '05',
        heading: 'Long-Term Ambitions',
        paragraphs: [
          'Long term, I aim to build and grow enduring companies rooted in real market demand—organizations respected equally for the quality of their work and the integrity of their relationships.',
          'Whether collaborating with fellow founders, advising on commercial growth, or launching new initiatives from Hyderabad, I value meaningful work with people who think in years rather than weeks.',
        ],
      },
    ],
    principles: [
      {
        title: 'Relationships before transactions',
        detail: 'Durable commercial outcomes follow genuine trust and shared incentives.',
      },
      {
        title: 'Clarity in research',
        detail: 'Understand the customer problem thoroughly before designing the solution.',
      },
      {
        title: 'Disciplined execution',
        detail: 'Ideas matter only when paired with consistent, accountable follow-through.',
      },
      {
        title: 'Long-term orientation',
        detail: 'Favor steady, sustainable business foundations over short-lived optics.',
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: "Let's start a thoughtful conversation.",
    lead:
      'I am open to conversations around entrepreneurship, strategic partnerships, business development, and meaningful professional opportunities.',
    availabilityNote: 'Based in Hyderabad, India · Open to domestic and international collaboration.',
    inquiryTopics: [
      'Entrepreneurship & Venture Collaboration',
      'Business Development & Partnerships',
      'Strategy & Opportunity Research',
      'Career & Leadership Opportunities',
      'General Inquiry',
    ],
  },
};
