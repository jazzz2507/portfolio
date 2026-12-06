export type RoadmapStatus = 'shipped' | 'now' | 'next';

export interface RoadmapEntry {
  readonly phase: string;
  readonly title: string;
  readonly body: string;
  readonly status: RoadmapStatus;
}

export const ROADMAP_LEAD = 'What I have shipped, and where this is going.';

export const ROADMAP_ENTRIES: readonly RoadmapEntry[] = [
  {
    phase: 'SHIPPED',
    title: 'Full-stack foundations',
    body: 'SkillMatch, a student project collaboration platform with a relational MySQL schema on Aiven, a Flask REST API, and decoupled Vercel and Render deployment.',
    status: 'shipped',
  },
  {
    phase: 'SHIPPED',
    title: 'Hackathon builds',
    body: 'Buy or Wait? built solo for the HackerRank Orchestrate Hackathon; BrandCrucible, a 7-stage Gemini pipeline built in a 35-hour sprint; DeepTrace (Voice Guard), a multimodal deepfake detection system built around SIH2026 and the NexusTiQ24 Solo GenAI Hackathon. DeepTrace (Voice Guard) uses wav2vec2, ViT/SigLIP, and OpenCV for multimodal deepfake detection.',
    status: 'shipped',
  },
  {
    phase: 'SHIPPED',
    title: 'GenAI engineering',
    body: 'Multi-stage prompt chaining, multimodal OCR and structured outputs with Pydantic and Zod, SSE streaming, rate-limit-resilient retry logic.',
    status: 'shipped',
  },
  {
    phase: 'NOW',
    title: 'Internship search',
    body: 'Targeting Full-Stack, GenAI and AI/ML Engineering internships.',
    status: 'now',
  },
  {
    phase: 'NEXT',
    title: 'Retrieval and production AI',
    body: 'A document Q&A system with hybrid search, query rewriting, and streaming answers.',
    status: 'next',
  },
  {
    phase: 'NEXT',
    title: 'Competitive and systems depth',
    body: 'Consistent data-structures-and-algorithms practice alongside shipped products.',
    status: 'next',
  },
];
