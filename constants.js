export const METADATA = {
  author: "Giridhar K",
  title: "Giridhar K | Software Engineer",
  description:
    "Giridhar K is a software engineer in Bengaluru who builds Python, FastAPI and PostgreSQL backends on Azure, and works on LLM fine-tuning and agentic AI.",
  siteUrl: "https://portfolio-beige-five-43.vercel.app/",
  twitterHandle: "@giridhark0915",
  keywords: [
    "Giridhar K",
    "Software Engineer",
    "Python Backend Developer",
    "AI/ML Engineer",
    "FastAPI",
    "LLM Applications",
    "Bengaluru",
    "Portfolio",
  ].join(", "),
  image: "/social-preview.png",
  language: "English",
  themeColor: "#000000",
};

export const MENULINKS = [
  {
    name: "Home",
    ref: "home",
  },
  {
    name: "Skills",
    ref: "skills",
  },
  {
    name: "Projects",
    ref: "projects",
  },
  {
    name: "Work",
    ref: "work",
  },
  {
    name: "Contact",
    ref: "contact",
  },
];

export const findMenuRef = (ref) =>
  MENULINKS.find((m) => m.ref === ref) || { ref };

export const TYPED_STRINGS = [
  "I am a software engineer",
  "I build FastAPI backends and LLM applications",
  "Software Engineer at Quintesys Technologies, Bengaluru",
];

export const SOCIAL_LINKS = [
  {
    name: "mail",
    url: "mailto:giridhar.cseai@gmail.com",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/giridhar-k09/",
  },
  {
    name: "github",
    url: "https://github.com/Giri1529",
  },
  {
    name: "resume",
    label: "Resume",
    url: "/resume/Giridhar_K_Software_Engineer.pdf",
  },
];

export const SKILL_GROUPS = [
  {
    title: "LANGUAGES",
    icons: ["python", "sql", "javascript"],
  },
  {
    title: "AI / ML",
    icons: ["pytorch", "sklearn", "huggingface"],
    chips: [
      "Hugging Face Transformers",
      "PEFT / LoRA",
      "QLoRA",
      "LLM fine-tuning",
      "Prompt engineering",
      "MLflow",
      "Azure ML",
    ],
  },
  {
    title: "GENAI & AGENTS",
    icons: ["langchain"],
    chips: [
      "RAG",
      "LangGraph",
      "Claude Agent SDK",
      "FAISS",
      "ChromaDB",
      "Agentic AI",
      "Multi-agent systems",
    ],
  },
  {
    title: "BACKEND & DATA",
    icons: ["fastapi", "postgresql"],
    chips: ["REST API design", "MySQL", "Pandas", "NumPy"],
  },
  {
    title: "CLOUD & DEVOPS",
    icons: ["azure", "docker", "git", "github", "gitlab"],
    chips: ["Azure Bicep", "GitLab CI/CD"],
  },
  {
    title: "FUNDAMENTALS",
    chips: [
      "Data structures & algorithms",
      "Object-oriented programming",
      "DBMS",
    ],
  },
];


export const PROJECTS = [
  {
    name: "Atrium",
    visualKey: "atrium",
    subtitle: "Quintesys Technologies",
    description: "Multi-tenant FastAPI and PostgreSQL platform with row-level security",
    fullDescription: "A multi-tenant backend platform built at Quintesys Technologies with FastAPI and PostgreSQL. Tenant isolation is enforced in the database with row-level security, and long-running work runs through a database-backed job queue. It is deployed live on Azure, with CI/CD pipelines in GitLab and infrastructure as code.",
    gradient: ["#0f172a", "#7000ff"],
    url: "",
    repo: "",
    features: [
      "Row-level security for tenant isolation in PostgreSQL",
      "Database-backed job queue with fair claiming, leases and retries",
      "Live progress streaming to the browser with server-sent events",
      "OIDC sign-in with TOTP two-factor authentication",
    ],
    achievements: [
      "Deployed live on Azure with Azure Bicep infrastructure as code",
      "Security checks built into the GitLab CI pipeline",
    ],
    tech: ["Python", "FastAPI", "PostgreSQL", "OIDC", "TOTP", "SSE", "GitLab CI", "Azure Bicep"],
  },
  {
    name: "QLoRA Fine-Tuning of a 7B Code LLM",
    visualKey: "qlora",
    subtitle: "Quintesys Technologies",
    description: "Parameter-efficient fine-tuning on Azure ML with MLflow tracking",
    fullDescription: "Fine-tuned a 7-billion-parameter code-generation language model using QLoRA on Azure ML, with experiment tracking in MLflow.",
    gradient: ["#1e1b4b", "#0ea5e9"],
    url: "",
    repo: "",
    features: [
      "QLoRA parameter-efficient fine-tuning of a 7B model",
      "Training runs on Azure ML",
      "Experiment tracking and comparison with MLflow",
    ],
    achievements: [],
    tech: ["Python", "PyTorch", "Hugging Face Transformers", "PEFT / LoRA", "Azure ML", "MLflow"],
  },
  {
    name: "Adapting Agent",
    visualKey: "agent",
    subtitle: "Quintesys Technologies (team project)",
    description: "Multi-agent software-delivery pipeline on the Claude Agent SDK",
    fullDescription: "A team project at Quintesys Technologies: a 13-stage multi-agent software-delivery pipeline built on the Claude Agent SDK. I contributed the headless auto-approval policy and risk-tier routing for the plan-approval stage, dispatch scheduling with per-stage overrides, an engine gateway, and a git-worktree manager.",
    gradient: ["#0f172a", "#0ea5e9"],
    url: "",
    repo: "",
    features: [
      "Auto-approval policy and risk-tier routing for the plan-approval stage",
      "Dispatch scheduling and per-stage overrides",
      "Engine gateway that moved six stages onto one interface",
      "Git-worktree manager for the code-generation stage",
    ],
    achievements: [],
    tech: ["Python", "Claude Agent SDK", "PySide6", "PostgreSQL", "pytest"],
  },
  {
    name: "RAKSHANA 24/7",
    subtitle: "1st Place — Alliance University Hackathon 2026",
    imageKey: "rakshana-24-7",
    description: "Full-stack digital threat intelligence platform with real-time monitoring",
    fullDescription: "Architected a digital threat intelligence platform: PWA frontend + Flask REST backend + Celery async task queues for continuous multi-source monitoring. AES-256 PII encryption, scraping pipelines (Telegram, paste sites), real-time Twilio alerts, and NLP-based contextual threat scoring. Designed for vernacular, mobile-first cyber-safety reporting.",
    gradient: ["#1a1f4d", "#ffd200"],
    url: "",
    repo: "",
    isFeatured: true,
    features: [
      "PWA frontend with offline-first reporting",
      "Flask REST backend + Celery async task queues",
      "Multi-source scraping (Telegram, paste sites)",
      "Real-time Twilio SMS alerts",
      "AES-256 PII encryption end-to-end",
      "NLP-based contextual threat scoring",
    ],
    achievements: [
      "1st Place — Alliance University Hackathon 2026",
      "Vernacular, mobile-first cyber-safety design",
      "Real-time multi-channel alerting",
    ],
    tech: ["Python", "Flask", "Celery", "Redis", "PWA", "JavaScript", "AES-256", "Twilio API", "NLP"],
  },
  {
    name: "Job Role Prediction System",
    imageKey: "job-prediction",
    description: "ML model that predicts job roles from educational background",
    fullDescription: "An intelligent machine learning system that predicts job roles based on educational background and skills. The system uses optimized ML pipelines with feature selection, hyperparameter tuning, and model comparison to deliver accurate predictions.",
    gradient: ["#667eea", "#764ba2"],
    url: "",
    repo: "",
    features: [
      "Predicts multiple job categories (Software Engineer, Data Analyst, ML Engineer, Web Developer, etc.)",
      "Optimized ML pipeline with feature selection and hyperparameter tuning",
      "Interactive UI with predictions, skill-industry trends, and personalized suggestions",
      "Visual insights showing education-to-job mapping and domain suitability"
    ],
    achievements: [
      "Built during the Infosys Springboard virtual internship",
      "Compared models with feature selection and hyperparameter tuning"
    ],
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Seaborn", "Streamlit", "Jupyter Notebook"]
  },
  {
    name: "DocuQuery AI",
    imageKey: "docuquery",
    description: "AI-powered document chatbot with semantic search",
    fullDescription: "An intelligent document question-answering system that uses natural language processing and semantic search to extract information from PDF documents. Supports multi-document search with context-aware retrieval.",
    gradient: ["#4facfe", "#00f2fe"],
    url: "",
    repo: "",
    features: [
      "Natural language question answering from uploaded documents",
      "Semantic search using vector embeddings and transformer models",
      "Multi-document search with context-aware retrieval",
      "Supports multi-page PDF documents"
    ],
    achievements: [
      "Built fallback response system for out-of-scope queries",
      "Implemented efficient vector indexing for multiple documents"
    ],
    tech: ["Python", "Hugging Face Transformers", "Sentence Transformers", "FAISS", "PyPDF2", "FastAPI", "Streamlit"]
  },
];

export const EXPERIENCE = [
  {
    value: "quintesys",
    title: "Quintesys Technologies",
    location: "Bengaluru, India",
    summary:
      "Software engineering at Quintesys Technologies in Bengaluru, working on backend platforms and LLM tooling.",
    roles: [
      {
        role: "Software Engineer",
        dates: "Dec 2026 \u2013 Present",
        points: [
          "Building and maintaining Atrium, a multi-tenant FastAPI and PostgreSQL platform deployed live on Azure.",
          "Implemented row-level security, a database-backed job queue and live progress streaming.",
          "Contributing to an internal multi-agent system built on the Claude Agent SDK.",
        ],
        tech: ["Python", "FastAPI", "PostgreSQL", "Azure", "Claude Agent SDK"],
      },
      {
        role: "AI/ML Engineer Intern",
        dates: "Jun 2026 \u2013 Nov 2026",
        points: [
          "Fine-tuned a 7B code-generation LLM with QLoRA on Azure ML, tracked in MLflow.",
          "Built the relay API of a document-processing portal and contributed to its worker components and SQL guard.",
          "Wrote auto-approval policy modules and a git worktree manager for an agent system.",
        ],
        tech: ["Python", "QLoRA", "Azure ML", "MLflow", "Claude Agent SDK"],
      },
    ],
  },
  {
    value: "infosys",
    title: "Infosys Springboard",
    location: "Remote",
    summary:
      "Infosys Springboard is a learning platform providing industry-relevant skills and career development opportunities.",
    roles: [
      {
        role: "Machine Learning Intern (Virtual Internship)",
        dates: "Sep 2025 \u2013 Nov 2025",
        points: [
          "Worked on an end-to-end machine learning project, Predicting Job Roles from Educational Background: data preprocessing, exploratory data analysis and feature engineering.",
          "Built, trained and compared predictive models that classify job roles from educational data, and used SQL to query and prepare the data.",
        ],
        tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "SQL"],
      },
    ],
  },
];

export const GTAG = "G-5HCTL2TJ5W";
