/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR ALL PORTFOLIO CONTENT
 * ─────────────────────────────────────────────────────────────────────────
 *  Edit the values here to update any section on the page — the components
 *  read everything from this file, so you never have to touch them.
 *
 *  ROLE LENSES: the site can be "tailored" for four kinds of roles. Most
 *  content is tagged with the lenses it's most relevant to (`lenses: [...]`).
 *  The active lens decides ordering, which bullets show first, the accent
 *  colour, and which résumé PDF the download buttons serve.
 *  Share a tailored link with `?for=<slug>`, e.g. `?for=software-engineer`.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type Lens = 'ai' | 'ml' | 'ds' | 'swe';
export const LENS_ORDER: Lens[] = ['ai', 'ml', 'ds', 'swe'];
const ALL: Lens[] = LENS_ORDER;

export type Metric = { value: string; label: string; source?: string };

export type LensInfo = {
  id: Lens;
  slug: string; // used in the shareable URL: ?for=<slug>
  label: string; // "AI Engineer"
  short: string; // compact label for small screens
  roles: string[]; // phrases cycled by the hero typewriter
  summary: string;
  resumeUrl: string;
  resumeFile: string;
  metrics: Metric[]; // impact band under the hero
};

export const lenses: Record<Lens, LensInfo> = {
  ai: {
    id: 'ai',
    slug: 'ai-engineer',
    label: 'AI Engineer',
    short: 'AI Eng',
    roles: ['AI Engineer', 'builds agentic RAG', 'ships LLM systems to prod'],
    summary:
      'AI/ML engineer building RAG pipelines, multi-agent systems, and fine-tuned LLMs at production scale — from retrieval that cut lookups from minutes to seconds, to grading automation that saves 20 hours every week.',
    resumeUrl: '/resumes/Akshar_Patel_Resume_AI_Engineer.pdf',
    resumeFile: 'Akshar_Patel_Resume_AI_Engineer.pdf',
    metrics: [
      { value: '98.0%', label: 'app-routing accuracy, up from 88.9%', source: 'Indiana University' },
      { value: '<25s', label: 'compliance lookups, down from 5–10 min', source: 'Hitachi' },
      { value: '0', label: 'wrong answers on 50 test queries, multi-agent RAG', source: 'Hitachi' },
      { value: '20hrs', label: 'saved every week by an AI autograder', source: 'Indiana University' },
    ],
  },
  ml: {
    id: 'ml',
    slug: 'ml-engineer',
    label: 'ML Engineer',
    short: 'ML Eng',
    roles: ['ML Engineer', 'ships forecasting models to prod', 'fine-tunes transformers on GPUs'],
    summary:
      'ML engineer who takes models from notebook to production — leakage-safe forecasting with MLflow-gated retraining on AWS Lambda, fine-tuning RoBERTa with LoRA on GPU clusters, and building multimodal text-image models.',
    resumeUrl: '/resumes/Akshar_Patel_Resume_ML_Engineer.pdf',
    resumeFile: 'Akshar_Patel_Resume_ML_Engineer.pdf',
    metrics: [
      { value: '+9', label: 'macro-F1 points over classical baselines', source: 'IU Research' },
      { value: '0.82', label: 'ROC-AUC, multimodal CNN + ViT', source: 'IU Research' },
      { value: '−23%', label: 'forecast error vs best baseline (164s → 127s)', source: 'Stopwatch' },
      { value: '98.0%', label: 'query-routing accuracy, up from 88.9%', source: 'Indiana University' },
    ],
  },
  ds: {
    id: 'ds',
    slug: 'data-scientist',
    label: 'Data Scientist',
    short: 'Data Sci',
    roles: ['Data Scientist', 'turns data into decisions', 'models demand at scale'],
    summary:
      'Data scientist who turns messy operational data into decisions — modeling demand across 42,000+ material-plant pairs to surface up to $23.5M in potential savings, and building rigorous, cross-validated NLP and vision models.',
    resumeUrl: '/resumes/Akshar_Patel_Resume_Data_Scientist.pdf',
    resumeFile: 'Akshar_Patel_Resume_Data_Scientist.pdf',
    metrics: [
      { value: '$23.5M', label: 'potential safety-stock savings identified', source: 'Hitachi' },
      { value: '42,000+', label: 'material-plant pairs modeled', source: 'Hitachi' },
      { value: '+9', label: 'macro-F1 points via RoBERTa fine-tuning', source: 'IU Research' },
      { value: '97%', label: 'precision on spam detection (94% recall)', source: 'ScaleCapacity' },
    ],
  },
  swe: {
    id: 'swe',
    slug: 'software-engineer',
    label: 'Software Engineer',
    short: 'SWE',
    roles: ['Software Engineer', 'builds fault-tolerant APIs', 'ships tested, CI-backed code'],
    summary:
      'Software engineer who builds reliable, well-tested backend and full-stack systems — distributed LLM routing at 566 req/s, fault-tolerant APIs with circuit breakers, and CI/CD-backed deployments on AWS and Azure.',
    resumeUrl: '/resumes/Akshar_Patel_Resume_Software_Engineer.pdf',
    resumeFile: 'Akshar_Patel_Resume_Software_Engineer.pdf',
    metrics: [
      { value: '566', label: 'req/s at 37ms P95 latency in load tests', source: 'AdaptiveRoute' },
      { value: '206', label: 'automated tests · 91% coverage', source: 'AdaptiveRoute' },
      { value: '31ms', label: 'API responses with caching + failover', source: 'Indiana University' },
      { value: '50+', label: 'monthly active users after rollout', source: 'Hitachi' },
    ],
  },
};

export const profile = {
  name: 'Akshar Patel',
  firstName: 'Akshar',
  lastName: 'Patel',
  location: 'Bloomington, IN, USA',
  email: 'patelakshar1104@gmail.com',
  phone: '+1 (224) 224-1987',
  status: 'Open to full-time roles · May 2027',
  now: 'AI Engineer @ Indiana University',
  available: true, // shows the "Open to …" badge
  // Photo lives at /public/profile.jpg (save your image there with that exact name).
  avatarUrl: '/profile.jpg',
};

export const socials = {
  github: 'https://github.com/Akshar106',
  linkedin: 'https://www.linkedin.com/in/akshar-patel11/',
  email: 'mailto:patelakshar1104@gmail.com',
};

export const about = {
  // 2–3 short paragraphs. Keep it human and specific.
  paragraphs: [
    "I'm an AI/ML engineer and MS Data Science student at Indiana University Bloomington (4.0 GPA). I care most about the parts of AI that make it dependable — retrieval, routing, evaluation, and reliability — the work that turns a promising demo into something people use every day.",
    'Right now I\'m a part-time AI Engineer at IU, where my routing system sends questions to the right one of 33 university applications with 98.0% accuracy. This summer at Hitachi Global Air Power I led the project behind a RAG assistant in Microsoft Teams that cut compliance lookups from minutes to seconds, presented it to the CEO, and modeled demand across 42,000+ material-plant pairs to surface up to $23.5M in potential savings.',
    "Before that: mental-health NLP and vision research on IU's Big Red 200 GPUs, production RAG APIs and CrewAI agents at Business Optima, NLP and semantic résumé search at ScaleCapacity, Power BI analytics at Helios Solutions, and two Springer-published papers on medical imaging. I'm looking for full-time roles starting May 2027.",
  ],
  // Quick facts shown as a small stat row
  stats: [
    { label: 'MS GPA', value: '4.0' },
    { label: 'Hands-on AI/ML (yrs)', value: '2+' },
    { label: 'AI/ML roles held', value: '5' },
    { label: 'Springer publications', value: '2' },
  ],
};

// ── Skills ────────────────────────────────────────────────────────────────
export type SkillGroup = { id: string; category: string; lenses: Lens[]; items: string[] };

export const skills: SkillGroup[] = [
  {
    id: 'llm',
    category: 'LLM Systems & Agents',
    lenses: ['ai', 'ml'],
    items: [
      'RAG',
      'LangChain',
      'LangGraph',
      'Multi-agent orchestration',
      'CrewAI',
      'Model Context Protocol (MCP)',
      'Prompt Engineering',
      'LLM Evaluation',
      'Copilot Studio',
      'Azure AI Search',
      'Snowflake Cortex Analyst',
      'Power Automate',
      'n8n',
    ],
  },
  {
    id: 'retrieval',
    category: 'Retrieval & Vector Search',
    lenses: ['ai', 'ml'],
    items: ['Hybrid Search', 'BM25', 'Rank Fusion', 'Cross-Encoder Reranking', 'Embeddings', 'Sentence Transformers', 'pgvector', 'FAISS', 'Pinecone'],
  },
  {
    id: 'ml',
    category: 'Machine Learning & Deep Learning',
    lenses: ['ml', 'ds', 'ai'],
    items: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'scikit-learn',
      'Hugging Face',
      'XGBoost',
      'LightGBM',
      'LoRA Fine-tuning',
      'RoBERTa',
      'Vision Transformers',
      'CNNs',
      'Transfer Learning',
      'Multimodal Learning',
      'Time-Series Forecasting',
    ],
  },
  {
    id: 'data',
    category: 'Data, Statistics & Analytics',
    lenses: ['ds', 'ml'],
    items: [
      'Pandas',
      'NumPy',
      'PySpark',
      'SQL',
      'EDA',
      'Hypothesis Testing',
      'Statistical Inference',
      'Cross-Validation',
      'Feature Engineering',
      'Class Imbalance',
      'Leakage Checks',
      'Error Analysis',
      'Power BI',
      'Azure Data Factory',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    id: 'lang',
    category: 'Languages',
    lenses: ['swe'],
    items: ['Python', 'Java', 'C#', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS', 'C++'],
  },
  {
    id: 'backend',
    category: 'Backend & Frameworks',
    lenses: ['swe', 'ai'],
    items: ['FastAPI', 'Flask', 'Spring Boot', 'ASP.NET Core', 'React', 'Next.js', 'Node.js', 'Express', 'Celery'],
  },
  {
    id: 'db',
    category: 'Databases',
    lenses: ['swe', 'ds'],
    items: ['PostgreSQL', 'SQL Server', 'Azure SQL', 'Snowflake', 'MongoDB', 'Redis', 'MySQL', 'SQLite'],
  },
  {
    id: 'cloud',
    category: 'Cloud, DevOps & MLOps',
    lenses: ['swe', 'ai', 'ml'],
    items: [
      'AWS (EC2, ECR, ECS Fargate, Lambda, RDS, ElastiCache, S3)',
      'Azure (App Service)',
      'Docker',
      'Terraform',
      'GitHub Actions',
      'MLflow',
      'Model Monitoring',
      'OpenTelemetry',
      'Prometheus',
      'Linux',
      'Git',
    ],
  },
  {
    id: 'practice',
    category: 'Engineering Practices',
    lenses: ['swe'],
    items: [
      'System Design',
      'Distributed Systems',
      'REST APIs',
      'Data Structures & Algorithms',
      'OOP',
      'CI/CD',
      'Unit & Integration Testing',
      'pytest · Vitest',
      'OIDC SSO · JWT · RBAC',
      'Agile · SDLC · JIRA',
    ],
  },
];

// ── Experience ────────────────────────────────────────────────────────────
export type Highlight = { text: string; lenses: Lens[] };
export type TaggedMetric = Metric & { lenses: Lens[] };

export type Experience = {
  id: string;
  role: string;
  /** Optional per-lens title, mirroring how each role-specific résumé labels it. */
  roleByLens?: Partial<Record<Lens, string>>;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  type: 'Full-time' | 'Internship' | 'Part-time';
  description: string;
  metrics: TaggedMetric[];
  highlights: Highlight[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    id: 'iu-ai',
    role: 'AI Engineer',
    company: 'Indiana University Bloomington',
    location: 'Bloomington, IN',
    period: 'Oct 2025 — Present',
    current: true,
    type: 'Part-time',
    description:
      "Building the routing, retrieval, and automation layer behind IU's student-facing AI tools — from app discovery to grading to analytics.",
    metrics: [
      { value: '98.0%', label: 'routing accuracy (from 88.9%)', lenses: ALL },
      { value: '31ms', label: 'responses w/ caching + failover', lenses: ['ai', 'ml', 'swe'] },
      { value: '20hrs', label: 'saved weekly', lenses: ['ai'] },
      { value: '94%', label: 'top-3 coverage in LLM outages', lenses: ['ml', 'swe'] },
      { value: '2.2s', label: 'P95 Text-to-SQL latency', lenses: ['ds'] },
      { value: '33', label: 'university apps routed', lenses: ['ds'] },
    ],
    highlights: [
      {
        text: 'Improved app-routing accuracy from 88.9% to 98.0% across 33 university applications using LangChain, hybrid retrieval (BM25 + embeddings), and constrained LLM-based routing.',
        lenses: ['ai', 'ml', 'ds'],
      },
      {
        text: 'Engineered a full-stack application discovery platform with React, FastAPI, C#/ASP.NET Core, and SQL Server, lifting routing accuracy from 88.9% to 98.0% across 33 IU applications.',
        lenses: ['swe'],
      },
      {
        text: 'Built fault-tolerant routing workflows with LangGraph, FastAPI caching, circuit breakers, and retrieval-based failover — 31 ms responses and 94% top-3 coverage during simulated LLM outages.',
        lenses: ['ai', 'ml', 'swe'],
      },
      {
        text: 'Saved faculty 20 hours weekly with an LLM autograder (Flask on Azure App Service) that scores 500–600 Canvas submissions across courses against rubrics, with instructor override.',
        lenses: ['ai', 'ml', 'swe'],
      },
      {
        text: 'Created a Text-to-SQL analytics prototype that lets dining managers query operational data in natural language — structured LLM interpretation, validated SQL generation, and access controls at 2.2 s P95 model latency.',
        lenses: ['ai', 'ds'],
      },
      {
        text: 'Built a secure IT ticket-routing prototype using FastAPI, hybrid search (BM25 + semantic retrieval), and ServiceNow REST APIs, secured with OIDC SSO, JWT validation, and RBAC, delivered in Agile sprints.',
        lenses: ['swe'],
      },
      {
        text: 'Automated unit and integration testing with GitHub Actions CI to catch defects before deployment.',
        lenses: ['swe'],
      },
    ],
    tech: ['LangChain', 'LangGraph', 'FastAPI', 'React', 'ASP.NET Core', 'SQL Server', 'Azure App Service', 'GitHub Actions'],
  },
  {
    id: 'hitachi',
    role: 'AI Engineering Intern',
    company: 'Hitachi Global Air Power',
    location: 'Michigan City, IN',
    period: 'May 2026 — Aug 2026',
    type: 'Internship',
    description:
      'Shipped an enterprise AI assistant in Microsoft Teams and ran the inventory analytics behind a multi-million-dollar savings opportunity.',
    metrics: [
      { value: '<25s', label: 'lookups (from 5–10 min)', lenses: ['ai', 'ml', 'swe'] },
      { value: '0', label: 'wrong answers on 50 test queries', lenses: ['ai'] },
      { value: '$23.5M', label: 'potential savings identified', lenses: ['ds', 'ml', 'swe'] },
      { value: '47.9%', label: 'safety-stock reduction', lenses: ['ds', 'ml'] },
      { value: '50+', label: 'monthly active users', lenses: ['ai', 'swe'] },
      { value: '42K+', label: 'material-plant pairs modeled', lenses: ['ds'] },
    ],
    highlights: [
      {
        text: 'Led the project that cut engineering and compliance lookups from 5–10 minutes to under 25 seconds by deploying a RAG assistant in Microsoft Teams with Copilot Studio and Azure AI Search.',
        lenses: ['ai', 'ml', 'swe'],
      },
      {
        text: 'Reached zero incorrect answers on 50 test queries with a multi-agent system that cross-references 1M+ engineering drawings and regulations from 100+ countries.',
        lenses: ['ai'],
      },
      {
        text: 'Enabled natural-language ERP analytics by integrating Snowflake Cortex Analyst through MCP across 10 SAP-derived tables, with Power Automate approval workflows for human review.',
        lenses: ['ai', 'ds', 'swe'],
      },
      {
        text: 'Identified up to $23.5M in potential safety-stock savings — a 47.9% reduction — by modeling demand in SQL across 42,000+ material-plant pairs with 52 weeks of history and six-month forecasts.',
        lenses: ['ds', 'ml', 'swe'],
      },
      {
        text: 'Raised inventory data quality across 16 Azure SQL tables — correcting negative demand values and duplicate weekly records, and investigating forecast-driven demand discrepancies.',
        lenses: ['ds', 'ml'],
      },
      {
        text: 'Rolled the assistant out to ~100 employees across 5 departments, reaching 50+ monthly active users; ran training sessions and presented results to the CEO and other executives.',
        lenses: ['ai', 'swe'],
      },
    ],
    tech: ['Copilot Studio', 'Azure AI Search', 'Snowflake Cortex Analyst', 'MCP', 'Power Automate', 'Azure SQL', 'Microsoft Teams'],
  },
  {
    id: 'iu-ra',
    role: 'Research Assistant',
    company: 'Indiana University · Kelley School of Business',
    location: 'Bloomington, IN',
    period: 'Jan 2026 — May 2026',
    type: 'Part-time',
    description: 'Researched NLP and multimodal deep learning for mental-health classification on large-scale social-media data.',
    metrics: [
      { value: '+9', label: 'macro-F1 points', lenses: ALL },
      { value: '0.82', label: 'ROC-AUC (multimodal)', lenses: ALL },
      { value: '700K+', label: 'Reddit posts', lenses: ALL },
    ],
    highlights: [
      {
        text: 'Fine-tuned RoBERTa on 700K Reddit posts using domain-adaptive pretraining and LoRA on Big Red 200 GPUs, improving mental-health classification macro-F1 by 9 points over Logistic Regression, SVM, and LightGBM baselines.',
        lenses: ['ai', 'ml', 'ds'],
      },
      {
        text: 'Built the end-to-end NLP pipeline — preprocessing, feature engineering, class balancing, stratified cross-validation, and structured error analysis.',
        lenses: ['ml', 'ds'],
      },
      {
        text: 'Developed a multimodal text-image fusion model with CNNs and Vision Transformers in PyTorch, reaching 0.82 ROC-AUC on 15K+ Twitter images.',
        lenses: ['ai', 'ml', 'ds'],
      },
    ],
    tech: ['PyTorch', 'RoBERTa', 'LoRA', 'Vision Transformers', 'Hugging Face', 'Big Red 200 HPC'],
  },
  {
    id: 'business-optima',
    role: 'AI Developer Intern',
    company: 'Business Optima',
    location: 'San Francisco, CA (Remote)',
    period: 'Oct 2024 — Feb 2025',
    type: 'Internship',
    description: 'Built production document-search and RAG services for healthcare and legal clients, plus agentic automation for internal operations.',
    metrics: [
      { value: '250ms', label: 'retrieval latency', lenses: ALL },
      { value: '60%', label: 'fewer repeat lookups', lenses: ALL },
      { value: '40%', label: 'less manual query handling', lenses: ['ai', 'ml', 'swe'] },
      { value: '500+', label: 'documents indexed', lenses: ['ds'] },
    ],
    highlights: [
      {
        text: 'Developed Flask-based document search APIs for healthcare and legal clients, indexing 500+ files with FAISS to achieve 250 ms retrieval latency.',
        lenses: ALL,
      },
      {
        text: 'Designed hybrid retrieval (dense FAISS embeddings + BM25) with reranking, semantic chunking, and metadata tagging to ground answers and reduce hallucinations on out-of-scope queries.',
        lenses: ['ai', 'ml'],
      },
      {
        text: 'Reduced repeated context lookups by 60% using a MongoDB-backed conversation memory layer.',
        lenses: ['ai', 'swe'],
      },
      {
        text: 'Containerized services with Docker and automated deployments to AWS EC2, ECR, and S3 with GitHub Actions CI/CD.',
        lenses: ['ai', 'swe'],
      },
      {
        text: 'Increased operational efficiency 15% with 5+ CrewAI agents for email outreach and Selenium-driven LinkedIn navigation.',
        lenses: ['ai', 'swe'],
      },
      {
        text: 'Cut manual query handling 40% with an n8n chatbot built on Pinecone semantic retrieval.',
        lenses: ['ai', 'ml'],
      },
    ],
    tech: ['Flask', 'FAISS', 'BM25', 'MongoDB', 'CrewAI', 'n8n', 'Pinecone', 'Selenium', 'Docker', 'AWS', 'GitHub Actions'],
  },
  {
    id: 'scalecapacity',
    role: 'Data Science Intern',
    company: 'ScaleCapacity',
    location: 'Los Angeles, CA (Remote)',
    period: 'Jun 2024 — Aug 2024',
    type: 'Internship',
    description: 'Built an NLP spam-detection system and a semantic résumé search, and ran large-scale exploratory analysis on unstructured text.',
    metrics: [
      { value: '97%', label: 'precision', lenses: ALL },
      { value: '94%', label: 'recall', lenses: ALL },
      { value: '30%', label: 'faster candidate screening', lenses: ['ai', 'ml', 'swe'] },
      { value: '50K+', label: 'text records analyzed', lenses: ['ds'] },
    ],
    highlights: [
      {
        text: 'Built an end-to-end email/SMS spam-detection pipeline with NLP preprocessing, TF-IDF feature engineering, and PostgreSQL, reaching 97% precision and 94% recall.',
        lenses: ALL,
      },
      {
        text: 'Analyzed 50K+ text records with SQL, Pandas, and NumPy to diagnose class imbalance and feature sparsity.',
        lenses: ['ds', 'ml'],
      },
      {
        text: 'Benchmarked 5+ classifiers (Naive Bayes, Logistic Regression, SVM, Random Forest, ensembles) using stratified cross-validation and hyperparameter tuning.',
        lenses: ['ds', 'ml', 'ai'],
      },
      {
        text: 'Shortened candidate screening time 30% with a résumé search over 1,000+ résumés embedded with Sentence Transformers (all-MiniLM-L6-v2) and indexed in FAISS for sub-second retrieval.',
        lenses: ALL,
      },
    ],
    tech: ['Python', 'NLP', 'TF-IDF', 'scikit-learn', 'Sentence Transformers', 'FAISS', 'PostgreSQL', 'Pandas'],
  },
  {
    id: 'helios',
    role: 'Data Analyst Intern',
    company: 'Helios Solutions',
    location: 'Vadodara, India',
    period: 'May 2023 — Jun 2023',
    type: 'Internship',
    description: 'Tuned Azure ETL pipelines and built Power BI dashboards for faster, data-driven decisions.',
    metrics: [
      { value: '15%', label: 'faster data loading', lenses: ALL },
      { value: '20%', label: 'faster decision turnaround', lenses: ALL },
      { value: '100K+', label: 'records visualized', lenses: ALL },
    ],
    highlights: [
      {
        text: 'Reduced data loading time 15% by tuning Azure Data Factory ETL pipelines alongside the data engineering team.',
        lenses: ALL,
      },
      {
        text: 'Improved decision turnaround 20% with 3 Power BI dashboards drawn from 100K+ records using SQL and Pandas.',
        lenses: ALL,
      },
    ],
    tech: ['Azure Data Factory', 'Power BI', 'SQL', 'Pandas'],
  },
];

// ── Projects ──────────────────────────────────────────────────────────────
export type Project = {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  summary: string;
  /** Architecture steps, rendered as an animated pipeline diagram. */
  pipeline: string[];
  metrics?: Metric[];
  highlights: string[];
  stack: string[];
  lenses: Lens[];
  github?: string;
  githubLabel?: string;
  demo?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    id: 'adaptiveroute',
    title: 'AdaptiveRoute',
    subtitle: 'Distributed LLM Routing Platform',
    year: '2026',
    summary:
      'An adaptive router that sends each request to the best of 5 specialized LLM agents — scoring semantic similarity, historical success, latency, cost, and load — with a reproducible benchmark of four routing strategies.',
    pipeline: ['Request', 'Score: similarity · history · latency · cost · load', '5 specialist agents', 'Retry · failover · idempotency', 'Response'],
    metrics: [
      { value: '566', label: 'req/s in load tests' },
      { value: '37ms', label: 'P95 latency' },
      { value: '206', label: 'tests · 91% cov' },
      { value: '43×', label: 'faster embed routing' },
    ],
    highlights: [
      'Fault-tolerant async execution with retries, failover, idempotency keys, and rate limiting.',
      'Benchmarked 4 routing strategies across 150 tasks and 900 LLM calls — 94% task success with LLM routing; embedding routing was 43× faster.',
      'Deployed on AWS ECS Fargate, RDS, and ElastiCache with Terraform, GitHub Actions CI/CD, and OpenTelemetry/Prometheus monitoring.',
    ],
    stack: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Terraform', 'AWS ECS Fargate', 'OpenTelemetry', 'Prometheus'],
    lenses: ['swe', 'ai'],
    github: 'https://github.com/Akshar106/adaptiveroute',
  },
  {
    id: 'edupilot',
    title: 'EduPilot',
    subtitle: 'Agentic RAG Tutor for University Courses',
    year: '2026',
    summary:
      'An AI tutor that answers from 3 graduate courses (58 lecture decks, 6.7K chunks) with page-level citations — a LangGraph agent with query routing, parallel retrieval, and answer verification.',
    pipeline: ['Student question', 'LangGraph router', 'Parallel hybrid retrieval (BM25 + pgvector)', 'Rank fusion → cross-encoder', 'Verified, cited answer'],
    metrics: [
      { value: '98%', label: 'lecture-first ranking' },
      { value: '34%', label: 'baseline ranking' },
      { value: '8–16s', label: 'responses (was 40s)' },
      { value: '453', label: 'backend tests' },
    ],
    highlights: [
      'Raised lecture-first source ranking from 34% to 98% across 44 queries with hybrid retrieval while maintaining keyword recall.',
      'Cut response time 60–80% (40s → 8–16s) by tuning LLM routing and local grounding — backed by 453 backend tests.',
      'v1 shipped a 7-stage multi-agent pipeline with an LLM-as-judge eval suite (50 cases, 8 metrics) that quantified a 3.7× citation-accuracy gap between 70B and 8B models.',
    ],
    stack: ['LangGraph', 'FastAPI', 'pgvector', 'Redis', 'Next.js', 'Docker'],
    lenses: ['ai', 'ml', 'ds', 'swe'],
    github:
      'https://github.com/Akshar106/EduPilot-A-Multi-Agent-Source-Grounded-Educational-AI-System-for-Adaptive-and-Cross-Domain-Learning',
    githubLabel: 'v1 source',
    note: 'v2 source is private — happy to walk through it.',
  },
  {
    id: 'stopwatch',
    title: 'Stopwatch',
    subtitle: 'Live Transit Delay Forecasting',
    year: '2026',
    summary:
      'An end-to-end ML system that predicts Boston bus and train delays 10–30 minutes ahead from real-time transit data ingested every minute — trained on 5.5M rows, evaluated on 1.7M forecasts from a later week, and live on AWS.',
    pipeline: ['Live MBTA feed · every minute', 'Point-in-time features (leakage-safe)', 'LightGBM + PyTorch models', 'MLflow tracking · drift monitoring', 'Forecasts on AWS Lambda'],
    metrics: [
      { value: '−23%', label: 'forecast error vs baseline' },
      { value: '127s', label: 'avg error (was 164s)' },
      { value: '5.5M', label: 'training rows' },
      { value: '1.7M', label: 'test forecasts' },
    ],
    highlights: [
      'Prevented leakage with time-based splits and point-in-time features; checks found zero test rows using future data.',
      'Weekly retraining promotes a new model only if it passes accuracy checks, with MLflow tracking and drift monitoring.',
      'Deployed on AWS Lambda with Docker and Terraform; automated data pipelines and retraining run on GitHub Actions.',
    ],
    stack: ['LightGBM', 'PyTorch', 'MLflow', 'AWS Lambda', 'Docker', 'Terraform', 'GitHub Actions'],
    lenses: ['ml', 'ds', 'swe'],
    github: 'https://github.com/Akshar106/stopwatch',
  },
  {
    id: 'bloomington-bus',
    title: 'Bloomington Bus',
    subtitle: 'Real-Time Transit Tracking Platform',
    year: '2026',
    summary:
      'Live Bloomington Transit arrivals plus how late each bus usually runs — a full-stack, unofficial student project for IU riders.',
    pipeline: ['Live transit feed', 'Spring Scheduler · every 30s', 'PostgreSQL history', 'Spring Boot REST API', 'React + TypeScript UI'],
    metrics: [
      { value: '30s', label: 'ingest cadence' },
      { value: '28d', label: 'delay history' },
    ],
    highlights: [
      'React + TypeScript frontend on Spring Boot REST APIs, with live arrivals and up to 28 days of historical delay data.',
      'Spring Scheduler ingestion pipeline writes updates every 30 seconds into PostgreSQL, covered by JUnit/Mockito tests and GitHub Actions CI.',
    ],
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'JUnit', 'GitHub Actions'],
    lenses: ['swe'],
    github: 'https://github.com/Akshar106/bloomington-bus',
  },
  {
    id: 'diabetic-retinopathy',
    title: 'Diabetic Retinopathy Detection',
    subtitle: 'Ensemble CNN for Medical Imaging',
    year: '2025',
    summary:
      'Multi-class retinopathy grading from fundus images and video with an ensemble of four CNNs, served through a Flask + MongoDB inference app.',
    pipeline: ['Fundus image / video', 'Augmentation + weighted loss', 'DenseNet · ResNet · Xception · InceptionV3', 'Ensemble → severity grade'],
    metrics: [
      { value: '97%', label: 'accuracy' },
      { value: '95%', label: 'sensitivity, high-risk' },
      { value: '+8%', label: 'minority-class F1' },
    ],
    highlights: [
      'Tackled class imbalance with data augmentation, weighted loss functions, and class-wise error analysis.',
      'Built a Flask + MongoDB inference application supporting both image and video analysis.',
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'scikit-learn', 'Flask', 'MongoDB'],
    lenses: ['ml', 'ds'],
    github: 'https://github.com/Akshar106/Diabetic-Retinopathy-Blindness-Detection-and-Staging',
  },
  {
    id: 'intellisphere',
    title: 'IntelliSphere',
    subtitle: 'Domain-Specific RAG Conversational AI',
    year: '2025',
    summary:
      'A RAG assistant for healthcare and legal document QA with recursive chunking, metadata-tagged indexing, and MongoDB-backed multi-session memory — shipped with real CI/CD.',
    pipeline: ['Documents', 'Recursive chunking + metadata', 'FAISS index (synced from S3)', 'Gemini + session memory', 'Grounded answer'],
    highlights: [
      'Containerized with Docker; GitHub Actions builds images to Amazon ECR and auto-deploys to EC2 through a self-hosted runner.',
    ],
    stack: ['Flask', 'LangChain', 'FAISS', 'Gemini', 'MongoDB', 'Docker', 'AWS'],
    lenses: ['ai'],
    github: 'https://github.com/Akshar106/IntelliSphere-Domain-Specific-RAG-Conversational-AI-',
  },
];

/** Project order per lens — the first one becomes the large featured card. */
export const projectOrder: Record<Lens, string[]> = {
  ai: ['edupilot', 'adaptiveroute', 'intellisphere', 'stopwatch', 'diabetic-retinopathy', 'bloomington-bus'],
  ml: ['stopwatch', 'edupilot', 'diabetic-retinopathy', 'adaptiveroute', 'intellisphere', 'bloomington-bus'],
  ds: ['stopwatch', 'diabetic-retinopathy', 'edupilot', 'intellisphere', 'adaptiveroute', 'bloomington-bus'],
  swe: ['adaptiveroute', 'edupilot', 'stopwatch', 'bloomington-bus', 'intellisphere', 'diabetic-retinopathy'],
};

// ── Publications ──────────────────────────────────────────────────────────
export type Publication = {
  title: string;
  authors: string;
  venue: string;
  publisher: string;
  year: string;
  href: string;
};

const springerSearch = (title: string) =>
  `https://link.springer.com/search?query=${encodeURIComponent(title)}`;

export const publications: Publication[] = [
  {
    title:
      'Enhanced Brain Tumor Classification Using Transfer Learning: A Comparative Analysis of Pre-trained CNN Models on MRI Images',
    authors: 'Patel, A., Shah, K., Yadav, H. N.',
    venue: 'ICDSA 2024',
    publisher: 'Springer LNNS, Vol. 1263',
    year: '2025',
    href: springerSearch('Enhanced Brain Tumor Classification Using Transfer Learning'),
  },
  {
    title: 'Fine-Tuning Deep Learning Model Using Transfer Learning for Pneumonia Diagnosis',
    authors: 'Shah, K., Patel, A., Yadav, H.',
    venue: 'ICT4SD 2024',
    publisher: 'Springer LNNS, Vol. 1159',
    year: '2025',
    href: springerSearch('Fine-Tuning Deep Learning Model Using Transfer Learning for Pneumonia Diagnosis'),
  },
];

// ── Education ─────────────────────────────────────────────────────────────
export type Education = {
  degree: string;
  school: string;
  period: string;
  gpa: string;
  location: string;
  details: string;
};

export const education: Education[] = [
  {
    degree: 'M.S. in Data Science',
    school: 'Indiana University Bloomington',
    period: 'Aug 2025 — May 2027',
    gpa: '4.0 / 4.0',
    location: 'Bloomington, IN, USA',
    details: 'Coursework: Applied Machine Learning, Large Language Models, Applied Database Technologies.',
  },
  {
    degree: 'B.Tech in Information Technology',
    school: 'Charotar University of Science and Technology (CHARUSAT)',
    period: 'Oct 2021 — May 2025',
    gpa: '8.83 / 10',
    location: 'Anand, Gujarat, India',
    details: 'Published two Springer papers on transfer learning for medical imaging.',
  },
];
