export const skills = [
  {
    title: 'AI & LLM Engineering',
    icon: 'ai',
    items: [
      ['LLM integration', 'Connect language models to applications through APIs or local inference.'],
      ['RAG', 'Retrieval-augmented generation gives a model relevant source passages before it answers.'],
      ['Embeddings', 'Represent text as vectors so a search can find similar meanings across different wording.'],
      ['AI Agents', 'Combine model decisions with tools to carry out a sequence of tasks.'],
      ['Prompt engineering', 'Define instructions, examples and output formats for a model.'],
      ['Local LLM deployment', 'Run language models on hardware controlled by the organization.']
    ]
  },
  {
    title: 'Backend Development',
    icon: 'backend',
    items: [
      ['Python', 'Implement application logic, data processing and model integrations.'],
      ['FastAPI', 'Build Python web APIs with typed request and response models.'],
      ['REST APIs', 'Expose application resources through consistent HTTP endpoints.'],
      ['PostgreSQL', 'Store related application records and manage changes with transactions.'],
      ['SQL', 'Query, join and summarize data across relational tables.']
    ]
  },
  {
    title: 'Frontend Development',
    icon: 'frontend',
    items: [
      ['React', 'Build reusable interface components that respond to changes in application state.'],
      ['TypeScript', 'Describe data structures and catch type mismatches during development.'],
      ['JavaScript', 'Handle browser events, network requests and dynamic page updates.'],
      ['HTML', 'Give content, forms and navigation a meaningful document structure.'],
      ['CSS', 'Adapt layouts, typography and visual states to different devices.']
    ]
  },
  {
    title: 'Voice AI',
    icon: 'voice',
    items: [
      ['Twilio', 'Connect phone calls to application logic and audio streams.'],
      ['Deepgram', 'Transcribe live speech for conversational applications.'],
      ['Whisper', 'Convert spoken audio into text for further processing.'],
      ['ElevenLabs', 'Generate spoken replies from text for voice agents.']
    ]
  },
  {
    title: 'Automation & Integration',
    icon: 'automation',
    items: [
      ['n8n', 'Connect triggers, data transformations and actions across business tools.'],
      ['API integrations', 'Exchange data between applications and handle service responses.'],
      ['Workflow automation', 'Route repetitive tasks between systems and flag exceptions for review.']
    ]
  },
  {
    title: 'Infrastructure & Tools',
    icon: 'tools',
    items: [
      ['Ollama', 'Manage and run local models through a command line or API.'],
      ['llama.cpp', 'Run language model inference on local CPUs and GPUs.'],
      ['LM Studio', 'Explore local models through a desktop interface and test them with a local server.'],
      ['Git', 'Track code changes and coordinate development across branches.'],
      ['Vercel', 'Deploy web applications and preview changes before release.']
    ]
  }
] as const

