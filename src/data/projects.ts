export type Project = {
  name: string
  category: string
  industry: string
  featured?: string
  flow: [string, string, string]
  art: 'core' | 'wave' | 'funnel' | 'paper' | 'globe' | 'home'
  color: string
  problem: string
  solution: string
  role: string
  contribution: string
  architecture: string
  technologies: string[]
  status: string
  statusNote?: string
  image?: { src: string; alt: string }
}

// Public summaries only. Keep client identities and internal designs out of the bundle.
export const projects: Project[] = [
  {
    name: 'Andy — AI-Powered Property Tax Assistant',
    category: 'Applications', art: 'home', color: '#47ebca',
    industry: 'Property tax',
    featured: 'Customer-facing AI',
    flow: ['Customer question', 'Language model', 'Chat response'],
    problem: 'Texas property owners need clear explanations of the protest process while completing their applications.',
    solution: 'Andy answers property tax protest questions directly inside the live application.',
    role: 'Hands-on AI developer',
    contribution: 'I built the customer-facing chat interface and integrated the language model with the application backend.',
    architecture: 'The Python backend passes each question to the model and returns its answer to the chat.',
    technologies: ['Python', 'LLM integration'],
    status: 'Live application'
  },
  {
    name: 'Sanctum — Private AI Platform',
    category: 'AI platforms', art: 'core', color: '#36dbff',
    industry: 'Enterprise AI',
    featured: 'Flagship architecture',
    flow: ['Document OCR', 'Retrieval', 'Local LLM'],
    problem: 'Teams need to search internal documents without sending sensitive data outside their environment.',
    solution: 'Sanctum uses locally hosted models and retrieval-augmented generation (RAG) to answer questions from internal documents.',
    role: 'AI Developer / Architect',
    contribution: 'I built the private AI infrastructure, deployed local models and integrated document retrieval into enterprise workflows.',
    architecture: 'PaddleOCR extracts text. Embeddings help retrieve relevant passages for the model. React connects to FastAPI services backed by PostgreSQL.',
    technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Ollama', 'MLX', 'Qwen', 'PaddleOCR', 'Embeddings'],
    status: 'Platform development',
    statusNote: 'Deployment of individual modules has yet to be confirmed.'
  },
  {
    name: 'AI Voice Agent Platform',
    category: 'AI platforms', art: 'wave', color: '#aa91ff',
    industry: 'Business telephony',
    flow: ['Outbound call', 'Speech to text', 'Spoken reply'],
    problem: 'People receiving payment reminders or sales follow-ups often have questions a recording cannot answer.',
    solution: 'Voice agents place outbound calls and respond to the person speaking.',
    role: 'AI Developer / Integration Engineer',
    contribution: 'I integrated telephony, speech recognition and voice synthesis, then tested the components for reminders and lead follow-ups.',
    architecture: 'Twilio and Telnyx handle calls. Deepgram and Whisper support transcription. ElevenLabs turns language model replies into speech.',
    technologies: ['Python', 'FastAPI', 'Twilio', 'Telnyx', 'Deepgram', 'Whisper', 'ElevenLabs', 'LLMs'],
    status: 'Components implemented and tested',
    statusNote: 'Production deployment of the full platform is unconfirmed.'
  },
  {
    name: 'RecruitAI — Recruitment Automation',
    category: 'Automation', art: 'funnel', color: '#47ebca',
    industry: 'Recruitment',
    flow: ['Résumé intake', 'Screening', 'Response'],
    problem: 'Recruiters need to compare differently formatted résumés while keeping up with candidate replies.',
    solution: 'RecruitAI combines résumé processing, screening and recruitment responses in one workflow.',
    role: 'Hands-on developer',
    contribution: 'I implemented résumé processing, candidate screening and automated responses in Python.',
    architecture: 'Backend services extract information from résumés for screening and use it in the response workflow.',
    technologies: ['Python'],
    status: 'Development / prototype',
    statusNote: 'Production deployment is unconfirmed.'
  },
  {
    name: 'DocShield — Document Intelligence',
    category: 'Automation', art: 'paper', color: '#6fabff',
    industry: 'Document verification',
    flow: ['OCR', 'Field extraction', 'Validation'],
    problem: 'Manual invoice and receipt checks can miss inconsistencies that warrant investigation.',
    solution: 'DocShield tests whether automated checks can flag potentially fraudulent documents for review.',
    role: 'Hands-on AI developer',
    contribution: 'I built the proof of concept, from reading scanned documents to extracting and validating fields.',
    architecture: 'OpenCV processes the image. PaddleOCR reads the text, and validation rules check the extracted fields for inconsistencies.',
    technologies: ['Python', 'FastAPI', 'PaddleOCR', 'Qwen', 'MLX', 'OpenCV'],
    status: 'Proof of concept (POC)'
  },
  {
    name: 'AI Itinerary Generator',
    category: 'Applications', art: 'globe', color: '#56e1fa',
    industry: 'Travel planning',
    flow: ['Trip inputs', 'Generation', 'Itinerary'],
    problem: 'Travelers need to turn a list of trip ideas into an itinerary.',
    solution: 'The application generates a travel plan from the traveler’s inputs.',
    role: 'Hands-on full-stack developer',
    contribution: 'I built the React interface and Python APIs and connected the language model to the application’s data layer.',
    architecture: 'React sends trip details to FastAPI. The backend calls the model to generate an itinerary and stores it in PostgreSQL.',
    technologies: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'LLM integration'],
    status: 'Implementation',
    statusNote: 'Production deployment is unconfirmed.'
  }
]

