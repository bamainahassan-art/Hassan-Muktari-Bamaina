export type ExpertiseCategory = 'All' | 'Infrastructure' | 'Software & Data' | 'Strategy';

export interface EducationItem {
  step: string;
  stage: string;
  institution: string;
  credential: string;
  date?: string;
}

export interface ExpertiseItem {
  number: string;
  title: string;
  summary: string;
  category: Exclude<ExpertiseCategory, 'All'>;
  focusPoints: string[];
}

export const PROFILE = {
  monogram: 'HMB',
  firstName: 'Hassan Muktari',
  lastName: 'Bamaina',
  fullName: 'Hassan Muktari Bamaina',
  role: 'Programme Analyst',
  qualification: 'Software Engineering Graduate',
  eyebrow: 'Personal Biography & Portfolio',
  intro:
    'Committed to excellence, driven by purpose, and dedicated to using knowledge and technology in service of meaningful impact.',
  note: 'Professional journey · Education · Public service',
  email: 'hasmubam@gmail.com',
  phoneDisplay: '+234 806 549 4739',
  phoneHref: '+2348065494739',
  location: 'Birnin Kudu, Jigawa State, Nigeria',
  affiliation: 'Federal Medical Centre, Birnin Kudu',
  unit: 'Information Technology Unit',
  degree: 'BSc, Software Engineering (December 2021)',
};

export const CORE_PILLARS = [
  {
    number: '01',
    lead: 'Purposeful',
    title: 'Public Service',
  },
  {
    number: '02',
    lead: 'Technology-led',
    title: 'Problem Solving',
  },
  {
    number: '03',
    lead: 'Continuous',
    title: 'Professional Growth',
  },
] as const;

export const BIOGRAPHY_PARAGRAPHS = {
  lead: 'I am Hassan Muktari Bamaina, a Programme Analyst with an academic background in Software Engineering.',
  body: [
    'My educational journey began at Bamaina Nomadic Primary School and continued at Hassan Ibrahim Gwarzo Secondary School before I proceeded to the American University of Nigeria, Yola, where I earned a Bachelor of Science in Software Engineering in December 2021.',
    'Since August 2024, I have been professionally affiliated with the Information Technology Unit of Federal Medical Centre, Birnin Kudu, Jigawa State. My interests span programme analysis and the practical use of technology to support effective institutional work.',
  ],
  note: 'This biography is based on the details supplied. Additional personal history, achievements and project examples can be added as they are confirmed.',
};

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    step: '01',
    stage: 'Primary',
    institution: 'Bamaina Nomadic Primary School',
    credential: 'Primary education',
  },
  {
    step: '02',
    stage: 'Secondary',
    institution: 'Hassan Ibrahim Gwarzo Secondary School',
    credential: 'Secondary education',
  },
  {
    step: '03',
    stage: 'University',
    institution: 'American University of Nigeria, Yola',
    credential: 'Bachelor of Science (BSc), Software Engineering',
    date: 'December 2021',
  },
];

export const CAREER_EXPERIENCE = {
  period: 'August 2024 — Present',
  role: 'Programme Analyst',
  institution: 'Federal Medical Centre, Birnin Kudu',
  location: 'Jigawa State, Nigeria',
  unit: 'Information Technology Unit',
  description:
    'Professional affiliation in the Information Technology Unit, bringing together programme-focused work and an academic foundation in software engineering.',
  highlights: [
    'Programme analysis and structured documentation supporting institutional operations',
    'Practical application of software engineering principles to public-sector workflows',
    'Cross-unit collaboration within healthcare information technology delivery',
  ],
};

export const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    number: '01',
    title: 'IT Support',
    summary: 'Technical assistance and user support.',
    category: 'Infrastructure',
    focusPoints: [
      'Frontline technical troubleshooting for hardware, peripherals, and workplace software',
      'User guidance and clear issue resolution across departmental teams',
    ],
  },
  {
    number: '02',
    title: 'Software & Systems',
    summary: 'Software and systems management.',
    category: 'Software & Data',
    focusPoints: [
      'Application lifecycle support grounded in software engineering principles',
      'Structured evaluation of institutional software reliability and usability',
    ],
  },
  {
    number: '03',
    title: 'Database Administration',
    summary: 'Database organisation and administration.',
    category: 'Software & Data',
    focusPoints: [
      'Structured data organisation, integrity checks, and routine maintenance',
      'Reliable record accessibility supporting institutional reporting workflows',
    ],
  },
  {
    number: '04',
    title: 'Network Management',
    summary: 'Network support and management.',
    category: 'Infrastructure',
    focusPoints: [
      'Connectivity monitoring and day-to-day local network troubleshooting',
      'Supporting dependable internal communication across organisational units',
    ],
  },
  {
    number: '05',
    title: 'ICT Project Coordination',
    summary: 'Coordination of technology-related projects.',
    category: 'Strategy',
    focusPoints: [
      'Structured planning, milestone tracking, and stakeholder alignment',
      'Translating technical requirements into clear operational deliverables',
    ],
  },
  {
    number: '06',
    title: 'Data Analysis',
    summary: 'Data analysis, documentation and reporting.',
    category: 'Software & Data',
    focusPoints: [
      'Synthesising operational data into clear, actionable documentation',
      'Programme reporting that supports evidence-based institutional decisions',
    ],
  },
  {
    number: '07',
    title: 'Systems Administration',
    summary: 'Systems administration and operational support.',
    category: 'Infrastructure',
    focusPoints: [
      'Routine systems upkeep, access hygiene, and operational continuity',
      'Maintaining stable day-to-day computing environments for staff',
    ],
  },
  {
    number: '08',
    title: 'Digital Transformation',
    summary: 'Technology-enabled institutional development.',
    category: 'Strategy',
    focusPoints: [
      'Identifying practical digital workflows to strengthen public-service delivery',
      'Bridging technical capability with long-term institutional effectiveness',
    ],
  },
];

export const PHILOSOPHY = {
  eyebrow: 'Personal Philosophy',
  quote: '“Excellence in service. Innovation in technology. Commitment to impact.”',
  note: 'A guiding statement for a professional journey shaped by learning, responsibility and continuous improvement.',
};
