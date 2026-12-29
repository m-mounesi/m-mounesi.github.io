import type { Profile } from '../types';

export const profile: Profile = {
  name: 'Mohammad Reza Mounesi',
  role: 'Python Backend Developer',
  tagline: 'Building maintainable APIs and understanding the systems behind them.',
  about: [
    'I build backend applications with a focus on clear architecture, maintainability, and practical engineering.',
    'My current focus is Python backend development: designing APIs, organizing business logic into cohesive modules, and building reliable foundations for web applications.',
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/m-mounesi' },
    { label: 'Repositories', href: 'https://github.com/m-mounesi?tab=repositories' },
  ],
  projects: [
    {
      name: 'FastAPI CRM',
      description:
        'A production-oriented CRM backend built with FastAPI, SQLAlchemy 2, Alembic, JWT authentication, and RBAC.',
      points: [
        'Modular backend structure with clear boundaries',
        'Access and refresh token flow, with role-based permissions',
        'Automated tests with Pytest',
      ],
      stack: ['FastAPI', 'SQLAlchemy 2', 'Alembic', 'PostgreSQL', 'JWT', 'Pytest'],
      href: 'https://github.com/m-mounesi/fastapi-crm',
    },
    {
      name: 'ContentFlow',
      description:
        'A Django-powered editorial platform focused on technology and software development.',
      points: [
        'Editorial and content-management direction',
        'Minimal, modern interface',
        'Built as a practical Django project',
      ],
      stack: ['Django', 'Django Templates', 'Tailwind CSS', 'PostgreSQL'],
      href: 'https://github.com/m-mounesi/contentflow',
    },
    {
      name: 'API Health Checker',
      description:
        'A small script that checks a list of API endpoints and reports status and response time.',
      points: [
        'Reports up, timeout, connection error, and HTTP error states',
        'Measures response time in milliseconds',
        'Uses a per-request timeout',
      ],
      stack: ['Python', 'Requests'],
      href: 'https://github.com/m-mounesi/api-health-checker',
    },
  ],
  skills: [
    { area: 'Language', items: ['Python', 'TypeScript', 'SQL'] },
    { area: 'Backend', items: ['FastAPI', 'Django', 'REST APIs', 'Authentication', 'Authorization'] },
    { area: 'Architecture', items: ['Modular monolith', 'Layered architecture'] },
    { area: 'Data', items: ['PostgreSQL', 'SQLAlchemy', 'Alembic'] },
    { area: 'Quality', items: ['Pytest', 'Integration testing', 'Docker'] },
  ],
  collaboration:
    'I am open to collaboration on Python projects, code reviews, and discussions about backend systems.',
  footerNote: 'Building software. Understanding systems. Keeping it simple.',
};
