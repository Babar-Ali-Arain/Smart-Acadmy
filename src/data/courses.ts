export type CourseId = 'DIT' | 'CIT' | 'OAT';

export interface CourseInfo {
  id: CourseId;
  code: string;
  fullName: string;
  tagline: string;
  duration: string;
  scheduleSummary: string;
  shifts: string[];
  standardFee: number;
  decemberFee: number;
  eligibility: string;
  imageUrl: string;
  imageAlt: string;
  modules: string[];
  outcomes: string[];
}

export const ACADEMY_INFO = {
  name: 'Smart Academy',
  addressLine: 'Civic Center, 2nd Floor',
  city: "Khairpur Mir's",
  region: 'Sindh, Pakistan',
  fullAddress: "Smart Academy, 2nd Floor, Civic Center, Khairpur Mir's",
  phone: '+92 300 3142500',
  whatsapp: '0300-3142500',
  email: 'admissions@smartacademykhp.edu.pk',
  hours: 'Monday – Saturday · 8:30 AM – 8:00 PM',
  decemberBanner:
    'December Cultural Offer: Enroll in DIT, CIT, or OAT for Rs. 2,000 instead of Rs. 2,500 — valid exclusively in December.',
} as const;

export const COURSES: CourseInfo[] = [
  {
    id: 'DIT',
    code: 'DIT',
    fullName: 'Diploma in Information Technology',
    tagline:
      'Comprehensive 1-year technical diploma covering operating systems, database management, web engineering, and enterprise networking.',
    duration: '12 Months',
    scheduleSummary: '2 Hours Daily · Lab + Theory',
    shifts: [
      'Morning Shift (9:00 AM – 11:00 AM)',
      'Afternoon Shift (2:00 PM – 4:00 PM)',
      'Evening Shift (5:30 PM – 7:30 PM)',
    ],
    standardFee: 2500,
    decemberFee: 2000,
    eligibility: 'Matriculation or Intermediate',
    imageUrl: '/src/assets/images/course_dit_workspace_1796727610286.jpg',
    imageAlt: 'DIT workstation showing code editor and network architecture diagram',
    modules: [
      'Computer Fundamentals & Windows/Linux Administration',
      'MS Office Suite & Relational Databases (MS Access / SQL)',
      'Web Design & Development (HTML5, CSS3, JavaScript)',
      'Computer Networking, Hardware & Troubleshooting',
    ],
    outcomes: [
      'Qualifies for government & private sector IT operator roles',
      'Hands-on final capstone project in our Civic Center lab',
    ],
  },
  {
    id: 'CIT',
    code: 'CIT',
    fullName: 'Certificate in Information Technology',
    tagline:
      'Focused 6-month practical certification building strong digital fluency, graphic layout, spreadsheets, and modern web basics.',
    duration: '6 Months',
    scheduleSummary: '90 Mins Daily · Guided Lab',
    shifts: [
      'Morning Shift (10:00 AM – 11:30 AM)',
      'Midday Shift (12:30 PM – 2:00 PM)',
      'Evening Shift (4:00 PM – 5:30 PM)',
    ],
    standardFee: 2500,
    decemberFee: 2000,
    eligibility: 'Matriculation or Equivalent',
    imageUrl: '/src/assets/images/course_cit_studio_1796727610057.jpg',
    imageAlt: 'Student at CIT workstation practicing IT foundations and layout',
    modules: [
      'Operating Systems & File Management',
      'Word Processing, Spreadsheets & Presentation Design',
      'InPage Urdu/Sindhi Composing & Essential Graphics',
      'Internet Research, Email Etiquette & Web Basics',
    ],
    outcomes: [
      'Ideal foundation for college students and entry-level clerks',
      'Weekly practical assessments with certified instructors',
    ],
  },
  {
    id: 'OAT',
    code: 'OAT',
    fullName: 'Office Automation & Typing',
    tagline:
      'Accelerated 3-month career program built for fast English/Urdu typing speed, official correspondence, and automated ledger reporting.',
    duration: '3 Months',
    scheduleSummary: '90 Mins Daily · Intensive Practice',
    shifts: [
      'Early Morning (8:30 AM – 10:00 AM)',
      'Afternoon Shift (3:00 PM – 4:30 PM)',
      'Evening Shift (6:00 PM – 7:30 PM)',
    ],
    standardFee: 2500,
    decemberFee: 2000,
    eligibility: 'Middle / Matriculation & Job Seekers',
    imageUrl: '/src/assets/images/course_oat_office_1796727610054.jpg',
    imageAlt: 'Office automation workstation with spreadsheet and official document drafting',
    modules: [
      'High-Speed Touch Typing (Target 40+ WPM)',
      'Official Document Formatting & Mail Merge in MS Word',
      'Financial Formulas, Pivot Tables & Charts in MS Excel',
      'MS PowerPoint Decks, PDF Workflows & Printing Setup',
    ],
    outcomes: [
      'Prepares candidates for banking, municipal & office tests',
      'Timed typing benchmarks recorded each Friday',
    ],
  },
];

export const HERO_LAB_IMAGE = '/src/assets/images/academy_hero_lab_1796727609328.jpg';
