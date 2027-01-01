import {
  BucketListItem,
  BlogPost,
  ExperienceItem,
  GuestbookEntry,
  PortfolioData,
  Project,
  SiteConfig,
  TechItem,
  UseItem,
} from "./types";

export const PLACEHOLDER_SITE_CONFIG: SiteConfig = {
  name: "Karthik",
  monogram: "k.",
  role: "AI Full-Stack Engineer",
  tagline:
    "Full-stack engineer specialising in AI-powered enterprise applications — shipping production LLM tools and full-stack systems in high-stakes environments.",
  headlinePrefix: "Engineering full-stack products & GenAI systems, built to",
  headlineHighlight: "scale",
  locationBadge: "HYDERABAD, INDIA · 3+ YEARS EXPERIENCE",
  cityLabel: "HYDERABAD",
  timezoneOffsetMinutes: 330, // IST (+5:30)
  timezoneShort: "IST",
  email: "karthik192.py@gmail.com",
  availabilityStatus: "OPEN TO WORK",
  availabilityText:
    "Open to full-stack & AI engineering roles and impactful product collaborations. Reach out to start a conversation.",
  resumeUrl: "",
  workstationSpec: "ASUS ROG STRIX G16",
  aboutBio: [
    "I'm Karthik, a full-stack engineer specialising in AI-powered enterprise applications. At GMR Group in Hyderabad, I've shipped production LLM tools alongside full-stack systems built with React, Node.js, Spring Boot, and PostgreSQL.",
    "I'm also a published ML researcher (IEEE ICSSIT 2023) with hands-on experience turning GenAI from prototype to production: from authoring SKILL.md automation workflows with Claude Code and Gemini API to hardening deployments with Docker, Nginx, SSL/TLS, and SAST scans.",
    "I care deeply about end-to-end ownership—translating business requirements into clean interfaces, resilient APIs, and secure production infrastructure.",
  ],
  aboutInterests: [
    "Applied AI & LLMs",
    "Full-Stack Engineering",
    "ML Research",
    "Security & DevOps",
  ],
  howIWorkTitle: "Clear specs, security-first, built to last",
  howIWorkSubtitle: "SPEC → BUILD → HARDEN → SHIP",
  whatYouGetItems: [
    "Full-stack React, Node & Spring Boot",
    "Applied AI & LLM integrations",
    "Security-hardened & tested releases",
    "Docker + Nginx SSL deployments",
  ],
  ctaHeadline: "BUILDING SOMETHING AMBITIOUS? LET'S CONNECT",
  ctaSubtext:
    "Open to full-stack & AI engineering roles and impactful product collaborations. Reach out to start a conversation.",
  socialLinks: {
    github: "https://github.com/Karthik192",
    linkedin: "https://linkedin.com/in/karthik192",
    website: "https://karthik192py.vercel.app/",
  },
  heroStrip: [
    {
      eyebrow: "NOW",
      dotColor: "green",
      title: "Senior Engineer",
      subtitle: "GMR Group · Hyderabad",
      href: "/about",
    },
    {
      eyebrow: "BUILDING",
      dotColor: "orange",
      title: "Enterprise AI & Apps",
      subtitle: "React, Node, Spring & LLMs",
      href: "/projects",
    },
    {
      eyebrow: "PUBLISHED",
      dotColor: "blue",
      title: "IEEE ICSSIT 2023",
      subtitle: "Zero-Shot BERT + Bi-LSTM",
      href: "/projects/stock-price-zero-shot-sentiment",
    },
  ],
};

export const PLACEHOLDER_PROJECTS: Project[] = [
  {
    slug: "airport-lost-and-found",
    title: "Airport Lost & Found",
    category: "ENTERPRISE APP",
    tagline:
      "End-to-end lost & found operations platform deployed on Azure VM with enterprise security hardening.",
    description:
      "Led end-to-end delivery in a 2-person team from BA requirements to production deployment—built with React, Node.js, Prisma, and PostgreSQL behind Docker, Nginx, and SSL/TLS.",
    highlights: [
      "React frontend paired with Node.js, Prisma ORM, and PostgreSQL",
      "Deployed on Azure VM with Docker, Nginx reverse proxy & HTTP→HTTPS 301",
      "Remediated SAST findings via Semgrep & Snyk to align with PII policies",
      "Delivered full test cases, user guide, and VAPT handoff documentation",
    ],
    techStack: ["React", "Node.js", "Prisma", "PostgreSQL", "Docker", "Nginx"],
    gradient: "from-blue-600 via-indigo-600 to-violet-700",
    githubUrl: "https://github.com/Karthik192",
    year: "2025",
    role: "Lead Full-Stack Engineer",
    type: "Enterprise Web Platform",
    featured: true,
    metrics: [
      { label: "Team Size", value: "2 Devs" },
      { label: "Security", value: "SAST + VAPT" },
      { label: "Hosting", value: "Azure VM" },
      { label: "Stack", value: "React + Node" },
    ],
    sections: [
      {
        number: "01",
        title: "From BA Requirements to Production",
        body: "Owned the entire lifecycle—translating airport operations workflows into a clean React interface backed by a strongly typed Prisma + PostgreSQL data model.",
      },
      {
        number: "02",
        title: "Security & Infrastructure Hardening",
        body: "Containerized the stack on an Azure VM behind an Nginx reverse proxy enforcing SSL/TLS. Ran Semgrep and Snyk SAST scans, remediated vulnerabilities, and aligned PII & data retention with enterprise security policies.",
      },
    ],
  },
  {
    slug: "vendor-risk-and-hr-assistant",
    title: "Vendor Risk & HR Policy Bots",
    category: "APPLIED AI",
    tagline:
      "Production LLM tools for real-time vendor sentiment monitoring and instant HR policy retrieval.",
    description:
      "Built two enterprise AI assistants: a RAG-based Vendor Risk Intelligence tool (Claude Sonnet + NewsAPI) and an HR Policy Chatbot (Gemini + FAISS) for instant documentation retrieval.",
    highlights: [
      "Real-time vendor sentiment & risk monitoring with Claude Sonnet + NewsAPI",
      "Fast semantic policy retrieval using Gemini API and FAISS vector search",
      "Designed for high-stakes operational clarity and grounded citations",
      "Authored reusable SKILL.md agent workflows for team velocity",
    ],
    techStack: ["Claude Sonnet", "Gemini API", "FAISS", "Python", "NewsAPI"],
    gradient: "from-fuchsia-600 via-purple-600 to-indigo-700",
    githubUrl: "https://github.com/Karthik192",
    year: "2025",
    role: "AI Full-Stack Engineer",
    type: "Enterprise GenAI Tools",
    featured: true,
    metrics: [
      { label: "Models", value: "Claude + Gemini" },
      { label: "Vector Index", value: "FAISS" },
      { label: "News Feed", value: "NewsAPI" },
      { label: "Runtime", value: "Python" },
    ],
    sections: [
      {
        number: "01",
        title: "Vendor Risk Intelligence",
        body: "Combined NewsAPI ingestion with Claude Sonnet to surface real-time vendor sentiment shifts and operational risk signals before they impact procurement.",
      },
      {
        number: "02",
        title: "HR Policy Chatbot",
        body: "Indexed internal policy documents into FAISS and paired it with Gemini so employees get instant, cited answers instead of digging through static PDFs.",
      },
    ],
  },
  {
    slug: "stock-price-zero-shot-sentiment",
    title: "Stock Prediction via Zero-Shot BERT",
    category: "IEEE RESEARCH",
    tagline:
      "Published IEEE ICSSIT 2023 research combining Zero-Shot BERT sentiment with CNN + Bi-LSTM.",
    description:
      "Collected market data (Yahoo Finance) and social tweets (Tweepy API), applied Zero-Shot BERT for sentiment labelling, and predicted next-day prices with a CNN + Bi-LSTM architecture.",
    highlights: [
      "Published at IEEE ICSSIT 2023 (doi:10.1109/ICSSIT55814.2023.10060957)",
      "Zero-Shot BERT sentiment labelling without manual tweet annotation",
      "Hybrid CNN + Bi-LSTM sequence model for next-day price prediction",
      "Built with HuggingFace Transformers, TensorFlow, and Python",
    ],
    techStack: ["Python", "HuggingFace", "TensorFlow", "BERT", "CNN + Bi-LSTM"],
    gradient: "from-emerald-600 via-teal-600 to-cyan-700",
    githubUrl: "https://github.com/Karthik192",
    liveUrl: "https://doi.org/10.1109/ICSSIT55814.2023.10060957",
    year: "2023",
    role: "Co-Author & ML Researcher",
    type: "Published ML Research",
    featured: true,
    metrics: [
      { label: "Venue", value: "IEEE ICSSIT" },
      { label: "Labelling", value: "Zero-Shot" },
      { label: "Model", value: "CNN+BiLSTM" },
      { label: "Framework", value: "TensorFlow" },
    ],
    sections: [
      {
        number: "01",
        title: "Zero-Shot Sentiment Pipeline",
        body: "Instead of relying on brittle lexicon rules or costly manual labels, we used Zero-Shot BERT via HuggingFace to score market sentiment across live Tweepy streams.",
      },
      {
        number: "02",
        title: "Hybrid Sequence Modeling",
        body: "Fused historical OHLCV features from Yahoo Finance with sentiment scores in a CNN + Bi-LSTM network to capture both local patterns and longer-term temporal dependencies.",
      },
    ],
  },
  {
    slug: "passenger-display-and-work-permit",
    title: "Passenger Display & Work Permit",
    category: "OPERATIONS",
    tagline:
      "Real-time airport passenger cab-count display and LDAP-authenticated Work Permit portal.",
    description:
      "Built a live Passenger Display System integrating a cab-count API (ReactJS, Node.js, MS SQL) and redesigned an enterprise Work Permit Request portal with LDAP auth and Spring Boot (JPA).",
    highlights: [
      "Real-time cab-count API integration for passenger arrival displays",
      "Enterprise LDAP authentication with Spring Boot (JPA) backend",
      "Selenium → Playwright Python pipeline saving ~3 hrs/week of manual reporting",
      "System Integration Testing & RCA for Airport Operations Centre (APOC)",
    ],
    techStack: ["ReactJS", "Spring Boot", "Node.js", "MS SQL", "Playwright"],
    gradient: "from-slate-800 via-zinc-900 to-neutral-950",
    githubUrl: "https://github.com/Karthik192",
    year: "2024",
    role: "Graduate Engineer Trainee",
    type: "Enterprise Systems",
    featured: true,
    metrics: [
      { label: "Backend", value: "Spring + Node" },
      { label: "Auth", value: "LDAP" },
      { label: "Database", value: "MS SQL" },
      { label: "Automation", value: "~3 hrs/wk" },
    ],
    sections: [
      {
        number: "01",
        title: "Real-Time Operational Visibility",
        body: "Connected live cab-count telemetry to ReactJS display boards backed by Node.js and MS SQL, giving arriving passengers instant transport availability.",
      },
    ],
  },
];

// No fake placeholder blog posts — add your real essays directly in Sanity or here later.
export const PLACEHOLDER_POSTS: BlogPost[] = [];

export const PLACEHOLDER_EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "GMR Group",
    role: "Senior Engineer",
    period: "Nov 2024 — Present",
    location: "Hyderabad, India",
    current: true,
    summary:
      "Leading full-stack and enterprise AI application delivery across high-stakes airport and operational environments.",
    impact: [
      "Eliminated manual report generation via a Python + Selenium → Playwright automation pipeline, saving ~3 hours/week of analyst effort",
      "Built a RAG-based Vendor Risk Intelligence tool (Claude Sonnet + NewsAPI) and an HR Policy Chatbot (Gemini + FAISS)",
      "Led end-to-end delivery of an Airport Lost & Found app (React, Node.js, Prisma, PostgreSQL) deployed on Azure VM (Docker + Nginx + SSL/TLS)",
      "Ran SAST scans (Semgrep + Snyk), remediated vulnerabilities, and aligned with enterprise PII & VAPT security policies",
      "Developed frontend workflows with Angular + PrimeNG for a Utility Connection Request app and authored SKILL.md GenAI workflows",
    ],
    techStack: [
      "React",
      "Angular",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Claude Code",
      "Gemini API",
      "Docker",
      "Nginx",
    ],
  },
  {
    id: "exp-2",
    company: "GMR Group",
    role: "Graduate Engineer Trainee",
    period: "Nov 2023 — Nov 2024",
    location: "Hyderabad, India",
    current: false,
    summary:
      "Built real-time operational displays, redesigned internal portals, and conducted system integration testing for APOC.",
    impact: [
      "Built a real-time Passenger Display System integrating a cab-count API using ReactJS, Node.js, and MS SQL",
      "Redesigned a Work Permit Request portal with LDAP authentication, Spring Boot (JPA) backend, and ReactJS frontend",
      "Conducted System Integration Testing for Airport Operations Centre (APOC), including RCA on video-analytics with ADS-B flight data",
      "Evaluated a vehicle telemetry POC with Tride Mobility covering IoT tracking and Advanced Video Telematics",
    ],
    techStack: ["ReactJS", "Spring Boot", "JPA", "Node.js", "MS SQL", "LDAP"],
  },
  {
    id: "exp-3",
    company: "PVP Siddhartha Institute of Technology",
    role: "B.Tech, Computer Science (GPA: 8.82/10.0)",
    period: "Sept 2019 — May 2023",
    location: "India",
    current: false,
    summary:
      "Focused on Artificial Intelligence, Sequential Models, and Computer Architecture. Published ML research at IEEE ICSSIT 2023 and ranked 1486 globally in TCS CodeVita Season 10.",
    impact: [
      "Published IEEE ICSSIT 2023 paper: Stock Price Prediction using Zero-Shot Sentiment Classification",
      "TCS CodeVita Season 10 — Global Rank 1486 in Round 2 (2022–2023)",
      "Completed Anthropic's Claude Code in Action & NPTEL Design and Analysis of Algorithms",
    ],
    techStack: ["Python", "Java", "TensorFlow", "HuggingFace", "Transformers"],
  },
];

// Real tools & technologies directly from Karthik's resume PDF
export const PLACEHOLDER_TECH_STACK: TechItem[] = [
  { name: "React", category: "FRONTEND" },
  { name: "TypeScript", category: "FRONTEND" },
  { name: "Angular", category: "FRONTEND" },
  { name: "PrimeNG", category: "FRONTEND" },
  { name: "Tailwind CSS", category: "FRONTEND" },
  { name: "Next.js", category: "FRONTEND" },
  { name: "Node.js", category: "BACKEND" },
  { name: "Spring Boot", category: "BACKEND" },
  { name: "Prisma ORM", category: "BACKEND" },
  { name: "PostgreSQL", category: "BACKEND" },
  { name: "MS SQL", category: "BACKEND" },
  { name: "MySQL", category: "BACKEND" },
  { name: "MongoDB", category: "BACKEND" },
  { name: "Claude Code", category: "AI" },
  { name: "Gemini API", category: "AI" },
  { name: "FAISS", category: "AI" },
  { name: "TensorFlow", category: "AI" },
  { name: "HuggingFace", category: "AI" },
  { name: "Python", category: "AI" },
  { name: "Docker", category: "TOOLS" },
  { name: "Nginx", category: "TOOLS" },
  { name: "Playwright", category: "TOOLS" },
  { name: "Semgrep", category: "TOOLS" },
  { name: "Snyk", category: "TOOLS" },
  { name: "Git", category: "TOOLS" },
];

export const PLACEHOLDER_USES: UseItem[] = [
  {
    id: "u0",
    name: "ASUS ROG Strix G16",
    category: "Hardware",
    spec: "Primary Workstation",
    description:
      "Daily driver for full-stack development, local AI workloads, motion graphics, and video editing.",
  },
  {
    id: "u-ae",
    name: "Adobe After Effects",
    category: "Apps",
    spec: "Motion Graphics & VFX",
    description: "UI motion design, kinetic typography, and visual compositing.",
  },
  {
    id: "u-pr",
    name: "Adobe Premiere Pro",
    category: "Apps",
    spec: "Video Editing",
    description: "Fast timeline cutting, pacing, and project demo reels.",
  },
  {
    id: "u-dv",
    name: "DaVinci Resolve",
    category: "Apps",
    spec: "Color Grading & Editing",
    description: "Color grading, finishing, and Fusion compositing.",
  },
  {
    id: "u1",
    name: "Claude Code",
    category: "Dev",
    spec: "Agentic Coding & SKILL.md",
    description: "Daily AI engineering companion for rapid prototyping and custom SKILL.md workflows.",
  },
  {
    id: "u2",
    name: "Playwright",
    category: "Dev",
    spec: "Browser Automation",
    description: "Replaced legacy Selenium scripts to automate enterprise reporting pipelines.",
  },
  {
    id: "u3",
    name: "Docker + Nginx",
    category: "CLI",
    spec: "Containers & Reverse Proxy",
    description: "Production Azure VM deployments with SSL/TLS and HTTP→HTTPS 301 redirects.",
  },
  {
    id: "u4",
    name: "Semgrep & Snyk",
    category: "CLI",
    spec: "SAST Security Scanning",
    description: "Automated static analysis to catch and remediate vulnerabilities before VAPT.",
  },
];

// No fake placeholder guestbook notes
export const PLACEHOLDER_GUESTBOOK: GuestbookEntry[] = [];

// Only verified milestones from Karthik's resume PDF
export const PLACEHOLDER_BUCKET_LIST: BucketListItem[] = [
  {
    id: "b1",
    title: "Publish an ML research paper at IEEE ICSSIT 2023",
    category: "Research",
    done: true,
    doneDate: "Jan 2023",
  },
  {
    id: "b2",
    title: "Rank in top 1,500 globally in TCS CodeVita Season 10 (Rank 1486)",
    category: "Competition",
    done: true,
    doneDate: "2023",
  },
  {
    id: "b3",
    title: "Lead end-to-end delivery of a VAPT-cleared production app at GMR Group",
    category: "Build",
    done: true,
    doneDate: "2025",
  },
];

export const PLACEHOLDER_PORTFOLIO_DATA: PortfolioData = {
  provider: "placeholder",
  siteConfig: PLACEHOLDER_SITE_CONFIG,
  projects: PLACEHOLDER_PROJECTS,
  posts: PLACEHOLDER_POSTS,
  experiences: PLACEHOLDER_EXPERIENCES,
  techStack: PLACEHOLDER_TECH_STACK,
  uses: PLACEHOLDER_USES,
  guestbook: PLACEHOLDER_GUESTBOOK,
  bucketList: PLACEHOLDER_BUCKET_LIST,
};
