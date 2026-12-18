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
    label: "Resume (Software Engineer)",
    url: "/resume/Giridhar_K_Software_Engineer.pdf",
  },
  {
    name: "resume",
    label: "Resume (AI/ML Engineer)",
    url: "/resume/Giridhar_K_AI_ML_Engineer.pdf",
  },
];

export const SKILLS = {
  languages: ["python", "sql", "javascript"],
  aiAndMl: ["pytorch", "sklearn", "huggingface", "langchain"],
  backendAndData: ["fastapi", "postgresql"],
  cloudAndTools: ["azure", "docker", "git", "gitlab"],
};

export const PROJECTS = [
  {
    name: "Atrium",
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

export const WORK_CONTENTS = {
  QUINTESYS: [
    {
      title: "Quintesys Technologies",
      description:
        "Software engineering at Quintesys Technologies in Bengaluru, working on backend platforms and LLM tooling.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Bengaluru, India
        </div>
      ),
    },
    {
      title: "Software Engineer",
      description:
        "Building and maintaining Atrium, a multi-tenant FastAPI and PostgreSQL platform deployed live on Azure. Implemented row-level security, a database-backed job queue and live progress streaming. Contributing to an internal multi-agent system built on the Claude Agent SDK.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Dec 2026 – Present
        </div>
      ),
    },
    {
      title: "AI/ML Engineer Intern",
      description:
        "Fine-tuned a 7B code-generation LLM with QLoRA on Azure ML, tracked in MLflow. Built the relay API of a document-processing portal and contributed to its worker components and SQL guard. Wrote auto-approval policy modules and a git worktree manager for an agent system.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Jun 2026 – Nov 2026
        </div>
      ),
    },
  ],
  INFOSYS: [
    {
      title: "Infosys Springboard",
      description:
        "Infosys Springboard is a learning platform providing industry-relevant skills and career development opportunities.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Virtual Internship
        </div>
      ),
    },
    {
      title: "Machine Learning Project",
      description:
        "Worked on an end-to-end machine learning project, Predicting Job Roles from Educational Background, covering data preprocessing, exploratory data analysis and feature engineering with Python, Pandas, NumPy and Scikit-learn.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Remote
        </div>
      ),
    },
    {
      title: "Model Development",
      description:
        "Built, trained and compared predictive models that classify job roles from educational data, and used SQL to query and prepare the data.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Sep 2025 – Nov 2025
        </div>
      ),
    },
  ],
  ROOMAN: [
    {
      title: "Rooman Technologies",
      description:
        "Rooman Technologies is a technology education and training company in Bengaluru.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          AI Data Quality Analyst Intern
        </div>
      ),
    },
    {
      title: "Data Quality for AI",
      description:
        "Worked on keeping data clean and reliable for AI applications: Python for data validation and automation, and SQL for extraction and cleansing.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          Bengaluru, On-site
        </div>
      ),
    },
    {
      title: "Data Quality Dashboards",
      description:
        "Built data quality dashboards with Power BI and Tableau to find and track data issues.",
      content: (
        <div className="h-full w-full flex items-center justify-center text-white px-4">
          May 2025 – Jul 2025
        </div>
      ),
    },
  ],
};

export const GTAG = "G-5HCTL2TJ5W";
