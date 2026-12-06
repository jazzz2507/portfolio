export interface IdentityContent {
  readonly firstName: string;
  readonly surnameInitial: string;
  readonly fullName: string;
  readonly location: string;
  readonly headline: string;
  readonly subline: string;
  readonly positioning: string;
  readonly statusLabel: string;
}

export interface ContactLinkItem {
  readonly label: string;
  readonly displayValue: string;
  readonly href: string;
  readonly icon: 'github' | 'linkedin';
}

export interface ContactContent {
  readonly statement: string;
  readonly email: string;
  readonly profiles: readonly ContactLinkItem[];
}

export interface StackRow {
  readonly category: string;
  readonly items: readonly string[];
}

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
  readonly kind: 'live' | 'github' | 'email';
}

export interface ProjectMetric {
  readonly numericValue?: number;
  readonly suffix?: string;
  readonly textValue?: string;
  readonly label: string;
}

export interface ProjectItem {
  readonly index: string;
  readonly title: string;
  readonly subtitle: string;
  readonly stack: string;
  readonly highlights: readonly string[];
  readonly metrics: readonly ProjectMetric[];
  readonly links: readonly ProjectLink[];
}

export interface NavItem {
  readonly label: string;
  readonly href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
];

export const IDENTITY: IdentityContent = {
  firstName: 'Jashwanth',
  surnameInitial: 'S',
  fullName: 'Jashwanth S',
  location: 'Chennai, Tamil Nadu, India',
  headline: 'Second-year CSE undergraduate building full-stack web apps and applied AI/ML systems.',
  subline: 'CGPA 8.99/10 · Rajalakshmi Engineering College (Anna University)',
  positioning: 'Targeting Full-Stack & AI/ML Engineering internships.',
  statusLabel: 'CHENNAI, IN // OPEN FOR INTERNSHIPS',
};

export const WORK_INTRO =
  'Four shipped engineering systems spanning multi-stage GenAI pipelines, deterministic financial verification, multimodal deepfake detection, and student matchmaking.';

export const CONTACT: ContactContent = {
  statement: 'Open for Full-Stack & AI/ML internships.',
  email: 'jashwanth2507@gmail.com',
  profiles: [
    {
      label: 'GitHub',
      displayValue: 'github.com/jazzz2507',
      href: 'https://github.com/jazzz2507',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      displayValue: 'linkedin.com/in/jashwanth-s-91476b380',
      href: 'https://www.linkedin.com/in/jashwanth-s-91476b380',
      icon: 'linkedin',
    },
  ],
};

export const STACK_GROUPS: readonly StackRow[] = [
  {
    category: 'Languages',
    items: ['Python', 'TypeScript', 'Java', 'C/C++', 'SQL'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['FastAPI', 'Flask', 'REST APIs'],
  },
  {
    category: 'AI Engineering',
    items: [
      'Google Gemini API',
      'Multi-Stage Prompt Chaining',
      'Structured Outputs (Pydantic, Zod)',
      'SSE Streaming',
      'Multimodal OCR',
    ],
  },
  {
    category: 'ML & Vision',
    items: [
      'Hugging Face Transformers',
      'wav2vec2',
      'ViT/SigLIP',
      'OpenCV',
      'Pandas',
      'NumPy',
    ],
  },
  {
    category: 'Data & Infra',
    items: ['MySQL', 'Supabase', 'Aiven', 'Render', 'Vercel'],
  },
];

export const PROJECTS: readonly ProjectItem[] = [
  {
    index: '01',
    title: 'BrandCrucible',
    subtitle: 'AI-Powered Brand Identity Pipeline',
    stack: 'FastAPI · React · TypeScript · Gemini API · Pydantic · Render · Vercel',
    highlights: [
      '7-stage generative AI prompt pipeline built in a 35-hour sprint.',
      'Real-time stage streaming via Server-Sent Events (SSE).',
      'Strict structured outputs with Pydantic and Zod.',
      'Custom exponential backoff and retry logic for rate-limit resilience.',
    ],
    metrics: [
      { numericValue: 7, label: 'STAGES' },
      { numericValue: 35, suffix: ' HR', label: 'SPRINT' },
    ],
    links: [
      { label: 'Live', href: 'https://brand-crucible.vercel.app', kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/jazzz2507/BrandCrucible', kind: 'github' },
    ],
  },
  {
    index: '02',
    title: 'Buy or Wait?',
    subtitle: 'Neuro-Symbolic Financial Decision Agent',
    stack: 'Python · Pandas · React · Google Gemini 1.5 Flash (Multimodal OCR)',
    highlights: [
      'Decouples multimodal receipt OCR (Gemini 1.5 Flash) from a deterministic Python/Pandas engine that runs 90-day cash-flow projections and safety-cushion math.',
      'Verified across 250+ test cases with zero arithmetic errors.',
      'Built solo for the HackerRank Orchestrate Hackathon.',
    ],
    metrics: [
      { numericValue: 250, suffix: '+', label: 'TEST CASES' },
      { numericValue: 0, label: 'ARITHMETIC ERRORS' },
      { numericValue: 90, suffix: '-DAY', label: 'PROJECTIONS' },
    ],
    links: [
      {
        label: 'CODE ON REQUEST',
        href: 'mailto:jashwanth2507@gmail.com?subject=Buy%20or%20Wait%3F%20source%20code%20request',
        kind: 'email',
      },
    ],
  },
  {
    index: '03',
    title: 'DeepTrace (Voice Guard)',
    subtitle: 'Multimodal Deepfake Detection System',
    stack: 'Python · FastAPI · React · Vite · Tailwind CSS · OpenCV · Hugging Face Transformers',
    highlights: [
      'Detects deepfakes across 3 media types: voice, image, video.',
      'Scam-context NLP in English, Hindi, and Tamil.',
      'Modular 4-engine FastAPI backend (wav2vec2, ViT/SigLIP, OpenCV frame aggregation).',
      'React dashboard with mic and drag-and-drop input, confidence gauge, and explainability logs.',
    ],
    metrics: [
      { numericValue: 3, label: 'MEDIA TYPES' },
      { numericValue: 4, label: 'ENGINES' },
      { numericValue: 3, label: 'LANGUAGES' },
    ],
    links: [
      {
        label: 'CODE ON REQUEST',
        href: 'mailto:jashwanth2507@gmail.com?subject=DeepTrace%20source%20code%20request',
        kind: 'email',
      },
    ],
  },
  {
    index: '04',
    title: 'SkillMatch',
    subtitle: 'Student Project Collaboration Platform',
    stack: 'React · TypeScript · Vite · Python · Flask · MySQL · Aiven',
    highlights: [
      'Full-stack matchmaking platform for university students to form project teams by complementary skills.',
      'Relational MySQL schema on Aiven.',
      'RESTful Flask API.',
      'Decoupled deployment on Vercel and Render.',
    ],
    metrics: [
      { textValue: 'REACT + FLASK + MYSQL', label: 'ARCHITECTURE' },
    ],
    links: [
      { label: 'Live', href: 'https://skillmatch-gold.vercel.app', kind: 'live' },
      { label: 'GitHub', href: 'https://github.com/jazzz2507/Skillmatch', kind: 'github' },
    ],
  },
];
