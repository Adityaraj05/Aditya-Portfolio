// All portfolio content lives here (source: résumé, Sept 2026).
// Edit this file to update the site. No component changes needed.

export const profile = {
  name: "Aditya Raj",
  initials: "AR",
  role: "AI Engineer",
  location: "Ahmedabad, Gujarat, India",
  email: "adityarajavi05@gmail.com",
  intro:
    "I build AI systems that do real work for businesses: multi-agent workflows and custom MCP tools that run sales prospecting and content production end to end, retrieval that grounds answers in the right data, and the FastAPI services that keep it all fast and reliable in production. Every system ships with evaluation and tracing, so quality is measured, not assumed.",
  links: {
    github: "https://github.com/Adityaraj05",
    linkedin: "https://www.linkedin.com/in/adityarajavi05",
    x: "https://x.com/Adityarajavi05",
    medium: "https://medium.com/@adityarajavi05",
  },
};

// Lines typed out in the hero code-editor card.
export const codeCard = {
  file: "engineer.py",
  lines: [
    [["kw", "engineer"], ["op", " = {"]],
    [["key", '    "name"'], ["op", ": "], ["str", '"Aditya Raj"'], ["op", ","]],
    [["key", '    "role"'], ["op", ": "], ["str", '"AI Engineer"'], ["op", ","]],
    [["key", '    "stack"'], ["op", ": ["], ["str", '"LangChain"'], ["op", ", "], ["str", '"LangGraph"'], ["op", ", "], ["str", '"FastAPI"'], ["op", "],"]],
    [["key", '    "agents"'], ["op", ": ["], ["str", '"MCP"'], ["op", ", "], ["str", '"tool calling"'], ["op", ", "], ["str", '"guardrails"'], ["op", "],"]],
    [["key", '    "evals"'], ["op", ": ["], ["str", '"Recall@K"'], ["op", ", "], ["str", '"faithfulness"'], ["op", "],"]],
    [["key", '    "focus"'], ["op", ": ["]],
    [["str", '        "Agentic workflows"'], ["op", ","]],
    [["str", '        "MCP tool servers"'], ["op", ","]],
    [["str", '        "RAG & LLM evaluation"'], ["op", ","]],
    [["op", "    ],"]],
    [["op", "}"]],
  ],
  badges: ["LangGraph", "MCP", "FastAPI", "Langfuse"],
};

export const about = {
  title: "Turning LLM prototypes into products teams can trust.",
  paragraphs: [
    "I'm an AI engineer at E2M Solutions in Ahmedabad. I build LLM products for agency clients: AI agents, MCP tools, retrieval pipelines and the Python APIs behind them.",
    "My systems automate real work, like sales prospecting and blog writing. I test and monitor each one so it stays reliable in production.",
  ],
  badge: { kicker: "Certified · 2024", title: "OCI Generative AI Professional", sub: "Oracle · Score 82.5/100" },
  facts: [
    { label: "Role", value: "Associate AI Executor" },
    { label: "Degree", value: "B.Tech CSE (AI)" },
    { label: "Location", value: "Ahmedabad, Gujarat, India" },
    { label: "Email", value: "adityarajavi05@gmail.com", href: "mailto:adityarajavi05@gmail.com" },
    { label: "LinkedIn", value: "linkedin.com/in/adityarajavi05", href: "https://www.linkedin.com/in/adityarajavi05" },
  ],
};

// Stat cards under the About section.
export const stats = [
  { value: "81%", label: "Top-5 retrieval precision (from 58%)" },
  { value: "99.5%", label: "Uptime on LLM inference APIs" },
  { value: "30%", label: "Faster tasks with multi-agent flows" },
  { value: "8.50", label: "B.Tech CGPA (AI specialisation)" },
];

export const education = [
  {
    period: "2021 – 2025",
    degree: "B.Tech in Computer Science & Engineering",
    detail: "AI specialisation",
    school: "Parul University, Vadodara",
    score: "8.50 CGPA",
  },
];

export const experience = [
  {
    role: "Associate AI Executor",
    company: "E2M Solutions",
    location: "Ahmedabad",
    period: "Jul 2025 – Present",
    points: [
      "Architected production RAG with adaptive chunking, OpenAI embeddings, Pinecone and re-ranking, lifting top-5 retrieval precision from 58% to 81% and cutting hallucinated answers by over a third.",
      "Designed multi-agent LangChain/LangGraph workflows with tool access and guardrails, reducing task time by 30% and raising valid JSON output from ~60% to 87% across 500+ runs.",
      "Built async FastAPI and Flask inference services for 3+ client deployments at 99.5% uptime with sub-second P95 latency.",
      "Developed custom MCP server tools that let Claude-based agents run prospecting, enrichment and CRM workflows end to end.",
      "Engineered SEO intelligence pipelines on SEMrush and DataForSEO with keyword clustering and automated blog generation, cutting production from 4+ hours to under 90 minutes per article and growing organic keyword coverage by 25%.",
    ],
    stack: ["LangChain", "LangGraph", "MCP", "FastAPI", "Pinecone", "Langfuse", "SEMrush API"],
  },
  {
    role: "Software Developer",
    company: "Satva Solutions",
    location: "Ahmedabad",
    period: "Jan 2025 – Jun 2025",
    points: [
      "Delivered OAuth 2.0 accounting integrations with QuickBooks and Xero, enabling real-time two-way sync and removing ~70% of manual reconciliation.",
      "Shipped 3+ integration modules in ASP.NET/C# on schedule across live client environments.",
    ],
    stack: ["C#", "ASP.NET", "OAuth 2.0", "REST APIs"],
  },
  {
    role: "Machine Learning Intern",
    company: "PinnacleWorks Infotech",
    location: "Gurgaon",
    period: "Jun 2023 – Jul 2023",
    points: [
      "Built 2 NLP classification models (TF-IDF, scikit-learn, NLTK) reaching 85%+ F1 on internal benchmarks, plus reusable text-processing pipelines.",
    ],
    stack: ["Python", "scikit-learn", "NLTK"],
  },
];

export const projects = [
  {
    name: "AI Sales Outbound Pipeline",
    category: "Sales automation",
    type: "Client project",
    summary:
      "Full-cycle prospecting and outreach across 13 U.S. metro markets, run by a 9-step MCP tool chain over Apollo, Clay, GoHighLevel, Instantly and HeyReach, with the email deliverability setup (SPF, DKIM, DMARC, warm-up) built in.",
    outcome: "~80% less manual list-building; leads auto-graded A–D by a buying-signal scoring engine.",
    stack: ["MCP", "FastAPI", "Railway", "Clay", "GoHighLevel"],
    links: [],
  },
  {
    name: "Blog Generation Engine",
    category: "Content & SEO",
    type: "Client project",
    summary:
      "MCP-powered content pipeline: SEMrush keyword research, competitive analysis, outlining and full drafting through a structured LLM tool chain with Claude.",
    outcome: "Production time cut from 4+ hours to under 90 minutes per article; +25% organic keyword coverage.",
    stack: ["Claude", "MCP", "SEMrush API", "DataForSEO"],
    links: [],
  },
  {
    name: "RAGWebChatBot",
    category: "Conversational AI",
    type: "Production",
    summary:
      "Retrieval-augmented chat over a product catalogue using OpenRouter and Supabase vector search, with intent classification, lead capture and an analytics dashboard.",
    outcome: "Live on a client storefront, answering product questions in real time.",
    stack: ["RAG", "OpenRouter", "Supabase", "Python"],
    links: [{ label: "Live site", href: "https://rivetmro.com" }],
  },
  {
    name: "Sales Data Chatbot",
    category: "Analytics",
    type: "Open source",
    summary:
      "Flask app on Groq's Mixtral-8x7B that turns natural-language sales questions into Python analysis and charts.",
    outcome: "Text-to-insight without writing queries.",
    stack: ["Flask", "Groq", "Astra DB", "Matplotlib"],
    links: [{ label: "GitHub", href: "https://github.com/Adityaraj05/Sales_Chat_Bot" }],
  },
  {
    name: "Text-to-Image Generator",
    category: "Generative AI",
    type: "Open source",
    summary: "Prompt-to-image generation with Hugging Face Diffusers and Stable Diffusion.",
    outcome: "Hands-on work with diffusion pipelines and model loading.",
    stack: ["Python", "Diffusers", "Stable Diffusion"],
    links: [{ label: "GitHub", href: "https://github.com/Adityaraj05/PromptToImageGenerate" }],
  },
];

export const skills = [
  {
    group: "LLM & Agents",
    items: ["LLMs", "RAG", "LangChain", "LangGraph", "CrewAI", "AutoGen", "MCP", "Tool calling", "Prompt engineering", "Guardrails"],
  },
  {
    group: "Evaluation & Observability",
    items: ["Langfuse", "Recall@K / Precision@K", "Faithfulness", "Groundedness", "Tracing", "Hallucination analysis"],
  },
  {
    group: "Retrieval",
    items: ["Pinecone", "OpenAI embeddings", "Semantic search", "Adaptive chunking", "Re-ranking", "Supabase vector search"],
  },
  {
    group: "Backend & APIs",
    items: ["Python", "FastAPI", "Flask", "REST", "Async execution", "Webhooks", "OAuth 2.0"],
  },
  {
    group: "ML",
    items: ["NLP", "Computer Vision", "Hugging Face Transformers", "TensorFlow", "scikit-learn", "Pandas"],
  },
  {
    group: "Cloud & Automation",
    items: ["Docker", "Railway", "Vercel", "Azure", "Git & CI/CD", "n8n", "Zapier"],
  },
];

export const writing = [
  {
    kind: "Article",
    title: "How I Evaluate a RAG Application End to End: From Retriever Metrics to Online Monitoring",
    date: "Nov 2026",
    source: "Medium",
    href: "https://medium.com/@adityarajavi05/how-i-evaluate-a-rag-application-end-to-end-from-retriever-metrics-to-online-monitoring-0a7026f2944b",
  },
  {
    kind: "Article",
    title: "Stop Vibe Coding: A Complete Beginner's Guide to Claude Code and Agentic Development",
    date: "Jul 2026",
    source: "Medium",
    href: "https://medium.com/@adityarajavi05/stop-vibe-coding-a-complete-beginners-guide-to-claude-code-and-agentic-development-d502228aa525",
  },
  {
    kind: "Publication",
    title: "The AI Cybersecurity Paradox: Offensive Threats and Defensive Innovations in Machine Learning Security",
    date: "May 2025",
    source: "Research paper",
    href: null,
  },
];

export const certifications = [
  { name: "Microsoft Certified: Azure AI Fundamentals", detail: "Score 82/100" },
  { name: "Oracle Cloud Infrastructure 2024 Generative AI Certified Professional", detail: "Score 82.5/100" },
  { name: "Code Unnati Program: SAP & Edunet Foundation", detail: "2023–2024" },
  { name: "Microsoft Learn Student Ambassador", detail: "Community leadership" },
];
