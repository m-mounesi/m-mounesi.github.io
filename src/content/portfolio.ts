export interface Experience {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface ContactLink {
  label: string;
  href?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  highlights: string[];
  repository: string;
}

// Add verified roles here when the professional information is ready.
const experience: Experience[] = [];

const contacts: ContactLink[] = [
  { label: 'Email', href: 'mailto:mounesi.post@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/m-mounesi' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammad-reza-mounesi' },
  { label: 'Telegram', href: 'https://t.me/iampycoder' },
];

const projects: Project[] = [
  {
    id: 'fastapi-crm',
    title: 'FastAPI CRM',
    description:
      'A production-oriented CRM backend built with FastAPI, SQLAlchemy 2, Alembic, JWT authentication, and role-based access control.',
    stack: ['FastAPI', 'SQLAlchemy 2', 'Alembic', 'PostgreSQL', 'JWT', 'Pytest'],
    highlights: [
      'Modular backend structure with clear boundaries',
      'Access and refresh token flow with role-based permissions',
      'Automated tests with Pytest',
    ],
    repository: 'https://github.com/m-mounesi/fastapi-crm',
  },
  {
    id: 'contentflow',
    title: 'ContentFlow',
    description:
      'A Django-powered editorial platform focused on technology and software development.',
    stack: ['Django', 'Django Templates', 'Tailwind CSS', 'PostgreSQL'],
    highlights: [
      'Editorial and content-management direction',
      'Minimal, modern interface',
      'Built as a practical Django project',
    ],
    repository: 'https://github.com/m-mounesi/contentflow',
  },
  {
    id: 'api-health-checker',
    title: 'API Health Checker',
    description:
      'A small Python script that checks a list of API endpoints and reports status and response time.',
    stack: ['Python', 'Requests'],
    highlights: [
      'Reports up, timeout, connection error, and HTTP error states',
      'Measures response time in milliseconds',
      'Uses a per-request timeout',
    ],
    repository: 'https://github.com/m-mounesi/api-health-checker',
  },
];

export const portfolio = {
  name: 'Mohammad Reza Mounesi',
  role: 'Backend Engineer',
  introduction:
    'Backend engineering focused on reliable APIs, clear architecture and maintainable systems. Technical decisions guided by requirements, constraints and trade-offs.',
  actions: [
    { label: 'View selected work', href: '#work' },
    { label: 'Get in touch', href: '#contact' },
  ],
  navigation: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    ...(experience.length ? [{ label: 'Experience', href: '#experience' }] : []),
    { label: 'Contact', href: '#contact' },
  ],
  projects,
  principles: [
    {
      title: 'Problem-solving',
      description:
        'Understand the requirements, the underlying problem and its constraints before choosing technologies or designing a solution.',
    },
    {
      title: 'Systems thinking',
      description:
        'Consider how components interact, how data moves between them and how those relationships shape system behavior.',
    },
    {
      title: 'Engineering quality',
      description:
        'Prioritize maintainability and testability, making architectural trade-offs explicit as requirements and systems evolve.',
    },
    {
      title: 'Intelligent AI Adoption',
      description:
        'Use AI tools and coding agents strategically to accelerate development. Apply engineering judgment to evaluate their output, verify code quality and retain responsibility for technical decisions.',
    },
  ],
  about:
    'Backend applications with a focus on clear architecture, maintainability, and practical engineering. Current work centers on Python backend development, API design, cohesive business logic, and reliable foundations for web applications.',
  expertise: [
    {
      title: 'Backend Development',
      description: 'Python applications and services with Django and FastAPI.',
    },
    { title: 'API Engineering', description: 'REST API design and implementation.' },
    {
      title: 'Systems and Data',
      description: 'Backend architecture, database design and data flow.',
    },
  ],
  experience,
  contacts,
  contactNote: 'Connect by email, GitHub, LinkedIn, or Telegram.',
} as const;
