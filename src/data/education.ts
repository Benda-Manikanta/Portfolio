import { EducationItem } from '../types/portfolio';

/**
 * Verified academic background data.
 * Keep only verified degree, institution, university, and graduation details.
 */
export const educationData: EducationItem[] = [
  {
    id: 'osmania-university',
    degree: 'Bachelor of Science (B.Sc. MECS)',
    institution: 'Aurora Degree & PG College',
    university: 'Osmania University',
    graduationYear: '2022',
    location: 'Hyderabad, India',
    notes: [
      'Completed undergraduate studies in Mathematics, Electronics, and Computer Science under Osmania University.',
    ],
  },
];
