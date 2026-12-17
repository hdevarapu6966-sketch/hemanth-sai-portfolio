type Entry = {
  title: string
  icon: 'development' | 'leadership' | 'architecture'
  responsibilities: string[]
  technologies?: string[]
} & (
  | { kind: 'role'; dates: { start: string; end: string } | null }
  | { kind: 'responsibilities' }
)

export const experience: Entry[] = [
  {
    kind: 'role',
    title: 'AI Intern',
    icon: 'development',
    dates: { start: '2025-02', end: '2025-06' },
    responsibilities: ['Worked on AI application development and technical problem solving.']
  },
  {
    kind: 'role',
    title: 'Team Lead',
    icon: 'leadership',
    dates: null,
    responsibilities: [
      'Clarified requirements with clients and coordinated implementation tasks across the team.',
      'Mentored developers and shared approaches to troubleshooting technical problems.'
    ]
  },
  {
    kind: 'responsibilities',
    title: 'AI architecture & full-stack implementation',
    icon: 'architecture',
    responsibilities: [
      'Built private AI infrastructure for Sanctum and integrated document retrieval with local language models.',
      'Connected the itinerary generator’s React interface to Python APIs and PostgreSQL.'
    ],
    technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'LLM integration', 'RAG']
  }
]

