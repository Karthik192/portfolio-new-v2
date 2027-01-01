import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

// Minimal Node 22 TypeScript-free generator using compiled or direct JSON copy
const outPath = path.resolve(process.cwd(), "sanity-seed.ndjson");

const docs = [
  {
    _id: "siteConfig-karthik",
    _type: "siteConfig",
    name: "Karthik",
    monogram: "k.",
    role: "AI Full-Stack Engineer",
    tagline:
      "Full-stack engineer specialising in AI-powered enterprise applications — shipping production LLM tools and full-stack systems in high-stakes environments.",
    headlinePrefix: "Engineering full-stack products & GenAI systems, built to",
    headlineHighlight: "scale",
    locationBadge: "HYDERABAD, INDIA · 3+ YEARS EXPERIENCE",
    cityLabel: "HYDERABAD",
    timezoneOffsetMinutes: 330,
    timezoneShort: "IST",
    email: "karthik192.py@gmail.com",
    availabilityStatus: "OPEN TO WORK",
    availabilityText:
      "Open to impactful full-stack & AI engineering roles and select freelance builds. Tell me what you're working on.",
    resumeUrl: "#resume",
    workstationSpec: "ASUS ROG STRIX G16",
    aboutBio: [
      "I'm Karthik, a full-stack engineer specialising in AI-powered enterprise applications. At GMR Group in Hyderabad, I've shipped production LLM tools—including RAG pipelines and real-time sentiment intelligence—alongside full-stack systems built with React, Node.js, Spring Boot, and PostgreSQL.",
      "I'm also a published ML researcher (IEEE ICSSIT 2023) with hands-on experience turning GenAI from prototype to production: from authoring SKILL.md automation workflows with Claude Code and Gemini API to hardening deployments with Docker, Nginx, SSL/TLS, and SAST scans.",
      "I care deeply about end-to-end ownership—translating business requirements into clean interfaces, resilient APIs, and secure production infrastructure.",
    ],
    aboutInterests: [
      "AI & RAG Systems",
      "Full-Stack Engineering",
      "ML Research",
      "Security & DevOps",
    ],
    howIWorkTitle: "Clear specs, security-first, built to last",
    howIWorkSubtitle: "SPEC → BUILD → HARDEN → SHIP",
    whatYouGetItems: [
      "Full-stack React, Node & Spring Boot",
      "Production RAG & LLM pipelines",
      "SAST-scanned & VAPT-ready security",
      "Docker + Nginx SSL deployments",
    ],
    ctaHeadline: "BUILDING SOMETHING AMBITIOUS? LET'S CONNECT",
    ctaSubtext:
      "Open to full-stack & AI engineering roles and impactful product collaborations. Reach out to start a conversation.",
    githubUrl: "https://github.com/Karthik192",
    linkedinUrl: "https://linkedin.com/in/karthik192",
    xUrl: "https://x.com",
  },
  {
    _id: "project-airport-lost-and-found",
    _type: "project",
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
    projectType: "Enterprise Web Platform",
    featured: true,
    metrics: [
      { _key: "m1", label: "Team Size", value: "2 Devs" },
      { _key: "m2", label: "Security", value: "SAST + VAPT" },
      { _key: "m3", label: "Transport", value: "TLS 301" },
      { _key: "m4", label: "Stack", value: "React + Node" },
    ],
  },
  {
    _id: "project-vendor-risk-hr-rag",
    _type: "project",
    slug: "vendor-risk-and-hr-rag",
    title: "Vendor Risk & HR RAG Suite",
    category: "GENAI / RAG",
    tagline:
      "Production RAG tools for real-time vendor sentiment monitoring and instant HR policy retrieval.",
    description:
      "Built two enterprise GenAI assistants: a RAG-based Vendor Risk Intelligence tool (Claude Sonnet + NewsAPI) and an HR Policy Chatbot (Gemini + FAISS) for instant documentation retrieval.",
    highlights: [
      "Real-time vendor sentiment & risk monitoring with Claude Sonnet + NewsAPI",
      "Fast semantic policy retrieval using Gemini API and FAISS vector search",
      "Designed for high-stakes operational clarity and grounded citations",
      "Authored reusable SKILL.md agent workflows for team velocity",
    ],
    techStack: ["Claude Sonnet", "Gemini API", "FAISS", "Python", "RAG"],
    gradient: "from-fuchsia-600 via-purple-600 to-indigo-700",
    githubUrl: "https://github.com/Karthik192",
    year: "2025",
    role: "AI Full-Stack Engineer",
    projectType: "Enterprise GenAI Tools",
    featured: true,
    metrics: [
      { _key: "m1", label: "Models", value: "Claude + Gemini" },
      { _key: "m2", label: "Vector Store", value: "FAISS" },
      { _key: "m3", label: "Data Feed", value: "NewsAPI" },
      { _key: "m4", label: "Grounding", value: "100% RAG" },
    ],
  },
  {
    _id: "project-stock-zero-shot-bert",
    _type: "project",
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
    projectType: "Published ML Research",
    featured: true,
    metrics: [
      { _key: "m1", label: "Venue", value: "IEEE ICSSIT" },
      { _key: "m2", label: "Labelling", value: "Zero-Shot" },
      { _key: "m3", label: "Model", value: "CNN+BiLSTM" },
      { _key: "m4", label: "Framework", value: "TensorFlow" },
    ],
  },
  {
    _id: "project-passenger-display-work-permit",
    _type: "project",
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
    projectType: "Enterprise Systems",
    featured: true,
    metrics: [
      { _key: "m1", label: "Backend", value: "Spring + Node" },
      { _key: "m2", label: "Auth", value: "LDAP" },
      { _key: "m3", label: "Database", value: "MS SQL" },
      { _key: "m4", label: "Automation", value: "~3 hrs/wk" },
    ],
  },
  {
    _id: "exp-gmr-senior",
    _type: "experience",
    company: "GMR Group",
    role: "Senior Engineer",
    period: "Nov 2024 — Present",
    location: "Hyderabad, India",
    current: true,
    summary:
      "Leading full-stack and GenAI application delivery across high-stakes airport and enterprise operations.",
    impact: [
      "Eliminated manual report generation via a Python + Selenium → Playwright automation pipeline, saving ~3 hours/week of analyst effort",
      "Built a RAG-based Vendor Risk Intelligence tool (Claude Sonnet + NewsAPI) and an HR Policy Chatbot (Gemini + FAISS)",
      "Led end-to-end delivery of an Airport Lost & Found app (React, Node.js, Prisma, PostgreSQL) deployed on Azure VM (Docker + Nginx + SSL/TLS)",
      "Ran SAST scans (Semgrep + Snyk), remediated vulnerabilities, and aligned with enterprise PII & VAPT security policies",
    ],
    techStack: ["React", "Angular", "Node.js", "Prisma", "PostgreSQL", "Claude Code", "Gemini API", "Docker", "Nginx"],
  },
  {
    _id: "exp-gmr-get",
    _type: "experience",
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
    ],
    techStack: ["ReactJS", "Spring Boot", "JPA", "Node.js", "MS SQL", "LDAP"],
  },
  {
    _id: "use-rog-g16",
    _type: "useItem",
    name: "ASUS ROG Strix G16",
    category: "Hardware",
    spec: "Primary Workstation",
    description:
      "Daily driver for full-stack development, local AI workloads, motion graphics, and video editing.",
  },
  {
    _id: "use-ae",
    _type: "useItem",
    name: "Adobe After Effects",
    category: "Apps",
    spec: "Motion Graphics & VFX",
    description: "UI motion design, kinetic typography, and visual compositing.",
  },
  {
    _id: "use-pr",
    _type: "useItem",
    name: "Adobe Premiere Pro",
    category: "Apps",
    spec: "Video Editing",
    description: "Fast timeline cutting, pacing, and project demo reels.",
  },
  {
    _id: "use-davinci",
    _type: "useItem",
    name: "DaVinci Resolve",
    category: "Apps",
    spec: "Color Grading & Editing",
    description: "Color grading, finishing, and Fusion compositing.",
  },
];

// Write NDJSON
fs.writeFileSync(outPath, docs.map((d) => JSON.stringify(d)).join("\n") + "\n", "utf8");
console.log(`Generated ${docs.length} Sanity seed documents at ${outPath}`);
// Reference unused import check avoided
void pathToFileURL;
