export const profile = {
  name: 'Arnav Mohan',
  headline: 'Software engineer building data pipelines, backend services and AI agents.',
  intro:
    'I’m an Analyst (Software Engineer - 1) at Deloitte USI in Hyderabad, where I build real-time data pipelines in Python on Google Cloud. Outside work, I build AI agents and enter hackathons.',
  email: 'arnavmohan45678@gmail.com',
  github: 'https://github.com/ArnavMohan65',
  linkedin: 'https://www.linkedin.com/in/arnavmohan65/',
  resume: '/Arnav_Mohan_Resume.pdf',
};

export interface Job {
  company: string;
  role: string;
  period: string;
  location: string;
  points: string[];
}

export const experience: Job[] = [
  {
    company: 'Deloitte USI',
    role: 'Analyst (Software Engineer - 1), previously intern Jan 2026 – Jul 2026',
    period: 'Jul 2026 – Present',
    location: 'Hyderabad',
    points: [
      'Build real-time data pipelines in Python on GCP that ingest and transform high-volume event streams for backend analytics.',
      'Added distributed tracing, structured logging and alerting across microservices.',
      'Harden microservice endpoints and APIs, applying OWASP secure coding standards and zero-trust design.',
    ],
  },
  {
    company: 'Bolt Innovative Transformations',
    role: 'Salesforce Developer Intern',
    period: 'Jul 2025 – Dec 2025',
    location: 'Remote',
    points: [
      'Built and configured business applications on Sales Cloud and Service Cloud with Lightning App Builder and Flow Automation.',
    ],
  },
];

export interface Project {
  name: string;
  description: string;
  result?: string;
  stack: string[];
  /** Public links only. Leave out if the repository is private. */
  links?: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: 'SonarShift',
    description:
      'A multi-agent system that triages SonarQube findings, writes fixes in isolated Git worktrees and opens tested pull requests for human review. If a run is killed, it resumes without repeating finished work.',
    result:
      'Resolved 8 of 9 fixable findings on a mirror of the open-source Zod library, confirmed by SonarQube Cloud, with all 2,104 tests passing.',
    stack: ['TypeScript', 'Node.js', 'SQLite', 'SonarQube'],
    links: [
      { label: 'Code', href: 'https://github.com/ArnavMohan65/nightshift-crew' },
      { label: 'Replay of a run', href: 'https://arnavmohan65.github.io/nightshift-crew/' },
    ],
  },
  {
    name: 'Breast cancer progression prediction',
    description:
      'An entry for the ongoing Novartis competition on Kaggle that predicts which patients face earlier disease progression, using an ensemble of Cox, gradient-boosted and kernel survival models.',
    result: 'Raised cross-validated concordance from 0.628 to 0.662.',
    stack: ['Python', 'XGBoost', 'CatBoost', 'scikit-learn'],
    links: [{ label: 'Kaggle profile', href: 'https://www.kaggle.com/arnavmohan65' }],
  },
  {
    name: 'Watchline',
    description:
      'A prototype voice agent for lone-worker safety check-ins, designed to call back on a timer and escalate to an emergency contact. Safety decisions are made by a deterministic state machine, not the language model.',
    result: 'Tested with 100+ automated tests and an offline call simulator.',
    stack: ['TypeScript', 'Fastify', 'WebSockets', 'Twilio', 'Gemini API'],
  },
  {
    name: 'Gift Returns Elf',
    description:
      'An agent that reads gift receipts from Box, works out the last day each gift can be returned and wakes itself up to send reminders. Built for Fly.io Hack-mas 2026.',
    stack: ['Python', 'SQLite', 'Gemini API', 'Fly.io'],
    links: [
      { label: 'Code', href: 'https://github.com/ArnavMohan65/gift-returns-elf' },
      { label: 'Demo', href: 'https://http--returns-elf--default--arnav-mohan.sprites.app' },
    ],
  },
  {
    name: 'VisionTrack',
    description:
      'A real-time video pipeline for attendance tracking that combines license plate detection, character recognition and face recognition to identify vehicles and the people in them.',
    stack: ['Python', 'PyTorch', 'OpenCV', 'YOLO'],
    links: [
      { label: 'Code', href: 'https://github.com/ArnavMohan65/Vehicle_Licenseplate_Recognizer' },
    ],
  },
];

export const skills: { area: string; items: string[] }[] = [
  { area: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C++', 'SQL'] },
  {
    area: 'Backend',
    items: ['Node.js', 'Express.js', 'Fastify', 'REST APIs', 'WebSockets', 'Microservices', 'Event-driven architecture'],
  },
  {
    area: 'AI and ML',
    items: ['Multi-agent workflows', 'MCP', 'Gemini API', 'PyTorch', 'scikit-learn', 'XGBoost', 'CatBoost', 'OpenCV'],
  },
  { area: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite'] },
  {
    area: 'Cloud',
    items: ['GCP (Pub/Sub, Cloud Run, Cloud Functions)', 'Docker', 'GitHub Actions', 'Linux'],
  },
  {
    area: 'Quality',
    items: ['Vitest', 'Playwright', 'SonarQube', 'Distributed tracing', 'OWASP Top 10'],
  },
  { area: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
];

export const education = {
  school: 'Vellore Institute of Technology, AP University',
  degree: 'B.Tech. in Computer Science Engineering',
  period: 'Sep 2022 – Jul 2026',
  grade: 'CGPA 9.13/10',
};

export const achievements: { text: string; link?: { label: string; href: string } }[] = [
  {
    text: 'Solved 1,380+ problems across LeetCode, CodeChef, Codeforces and GeeksforGeeks, and entered 100+ contests.',
    link: { label: 'Codolio profile', href: 'https://codolio.com/profile/JnFB3Zuy' },
  },
  { text: 'AWS Academy Graduate in Cloud Architecting and Cloud Foundations.' },
];
