export const about = {
  label: 'About me',
  journey: [
    'I design the system architecture and build Python backends and React applications. For Sanctum, I integrated local language models with document retrieval. For voice agents, I connected external telephony and speech services to automate outbound calls.',
    'As a team lead, I break client requirements into development tasks, coordinate the team and explain how technical decisions affect the people using the software.'
  ],
  highlightsTitle: 'Professional highlights',
  highlights: [
    {
      icon: 'workflow',
      title: 'Business requirements',
      summary: 'Turning a workflow into working software',
      detail: 'I walk through the current process with clients, identify the decisions that need human judgment and translate the remaining steps into features the team can build and test.'
    },
    {
      icon: 'code',
      title: 'Full-stack engineering',
      summary: 'Connecting interfaces, APIs and data',
      detail: 'I build React and TypeScript interfaces, develop Python services with FastAPI and use SQL and PostgreSQL to connect application logic to business data.'
    },
    {
      icon: 'ai',
      title: 'Applied AI and private infrastructure',
      summary: 'Local models, document retrieval and automation',
      detail: 'My hands-on work includes the Sanctum Private AI Platform and the DocShield proof of concept. I work with local LLMs, retrieval-augmented generation and OCR to make information in documents easier to use.'
    },
    {
      icon: 'team',
      title: 'Team and client coordination',
      summary: 'Keeping technical decisions clear',
      detail: 'I coordinate implementation tasks across the team and explain technical trade-offs to clients in terms of how each option affects their workflow.'
    }
  ] as const,
}
