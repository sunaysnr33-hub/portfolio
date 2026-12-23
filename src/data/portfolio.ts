export type SkillCategory =
  | "Languages"
  | "Frameworks"
  | "Backend"
  | "Databases"
  | "Tools"
  | "Core";

export type SkillItem = {
  name: string;
  category: SkillCategory;
  iconKey: string;
  color: string;
  tag: string;
};

export const PROFILE = {
  name: "SUNAY N",
  initials: "SN",
  role: "Software Developer",
  tagline: "Building full-stack software & secure, reliable systems.",
  location: "Bangalore, India",
  availability: "SOFTWARE DEVELOPER",
  summary:
    "Proactive final-year B.Tech Computer Science student specializing in Cybersecurity. Strong foundation in full-stack development, computer networks, operating systems, and security principles—driven by analytical problem-solving and building scalable, real-world systems.",
  phone: "+91-9880208384",
  phoneHref: "tel:+919880208384",
  email: "sunaysnr33@gmail.com",
  emailHref: "mailto:sunaysnr33@gmail.com",
  linkedinDisplay: "linkedin.com/in/sunay-n-241bb935a",
  linkedinHref: "https://linkedin.com/in/sunay-n-241bb935a",
};

export const STATS = [
  { label: "Current Role", value: "AUG 2026", sub: "Software Developer", color: "#A3E635" },
  { label: "Degree", value: "2027", sub: "B.Tech CSE (Cyber Sec)", color: "#69D2E7" },
  { label: "PUC Score", value: "92.3%", sub: "Narayana PU College", color: "#FFDB58" },
  { label: "Certifications", value: "03", sub: "SQL • AWS • Python", color: "#FF90E8" },
];

export const SKILLS: SkillItem[] = [
  // Languages
  { name: "Java", category: "Languages", iconKey: "java", color: "#FF8A5B", tag: "LANG" },
  { name: "C", category: "Languages", iconKey: "c", color: "#69D2E7", tag: "LANG" },
  { name: "JavaScript", category: "Languages", iconKey: "javascript", color: "#FFDB58", tag: "LANG" },
  { name: "Python", category: "Languages", iconKey: "python", color: "#A3E635", tag: "LANG" },
  { name: "SQL", category: "Languages", iconKey: "sql", color: "#C4B5FD", tag: "LANG" },

  // Frameworks & Web
  { name: "React", category: "Frameworks", iconKey: "react", color: "#69D2E7", tag: "UI" },
  { name: "Next.js", category: "Frameworks", iconKey: "nextjs", color: "#FFFFFF", tag: "FULL" },
  { name: "Express.js", category: "Frameworks", iconKey: "express", color: "#A3E635", tag: "WEB" },
  { name: "HTML5", category: "Frameworks", iconKey: "html", color: "#FF8A5B", tag: "WEB" },
  { name: "CSS3", category: "Frameworks", iconKey: "css", color: "#69D2E7", tag: "WEB" },

  // Backend & APIs
  { name: "Node.js", category: "Backend", iconKey: "nodejs", color: "#A3E635", tag: "RT" },
  { name: "FastAPI", category: "Backend", iconKey: "fastapi", color: "#5CE1E6", tag: "API" },
  { name: "REST API", category: "Backend", iconKey: "restapi", color: "#FFDB58", tag: "API" },

  // Databases
  { name: "PostgreSQL", category: "Databases", iconKey: "postgresql", color: "#69D2E7", tag: "DB" },
  { name: "MySQL", category: "Databases", iconKey: "mysql", color: "#FF90E8", tag: "DB" },
  { name: "MongoDB", category: "Databases", iconKey: "mongodb", color: "#A3E635", tag: "DB" },

  // Tools
  { name: "Git", category: "Tools", iconKey: "git", color: "#FF8A5B", tag: "TOOL" },
  { name: "GitHub", category: "Tools", iconKey: "github", color: "#FFFFFF", tag: "TOOL" },
  { name: "VS Code", category: "Tools", iconKey: "vscode", color: "#69D2E7", tag: "TOOL" },
  { name: "Google Colab", category: "Tools", iconKey: "colab", color: "#FFDB58", tag: "TOOL" },

  // Core CS
  { name: "DSA", category: "Core", iconKey: "dsa", color: "#FF90E8", tag: "CORE" },
  { name: "OOP", category: "Core", iconKey: "oop", color: "#C4B5FD", tag: "CORE" },
  { name: "DBMS", category: "Core", iconKey: "dbms", color: "#69D2E7", tag: "CORE" },
  { name: "OS", category: "Core", iconKey: "os", color: "#FFDB58", tag: "CORE" },
  { name: "Computer Networks", category: "Core", iconKey: "cn", color: "#A3E635", tag: "CORE" },
  { name: "Cyber Security", category: "Core", iconKey: "security", color: "#FF8A5B", tag: "SEC" },
];

export const SKILL_CATEGORIES: ("All" | SkillCategory)[] = [
  "All",
  "Languages",
  "Frameworks",
  "Backend",
  "Databases",
  "Tools",
  "Core",
];

export const EXPERIENCE = [
  {
    role: "Software Developer",
    company: "Sansera Engineering Pvt Ltd",
    period: "Aug 2026 – Present",
    status: "CURRENT",
    location: "Bangalore, India",
    accent: "#A3E635",
    summary:
      "Contributing as a Software Developer building reliable full-stack applications and database-driven workflows with focus on code quality and security.",
    highlights: [
      "Developing responsive web interfaces and internal tooling using React, Next.js, and Python.",
      "Building and integrating backend services and REST APIs with Node.js and FastAPI.",
      "Designing queries and managing structured relational data with PostgreSQL and SQL.",
      "Applying software engineering fundamentals, Git workflows, and security-first thinking across projects.",
    ],
    stack: ["Python", "React", "Next.js", "Node.js", "FastAPI", "PostgreSQL"],
  },
];

export type ProjectItem = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  accent: string;
  badge: string;
  link?: string;
  linkLabel?: string;
  bullets: string[];
  tech: string[];
  type: "healthconnect" | "exoplanet" | "fraud";
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "healthconnect",
    number: "01",
    title: "HealthConnect – AI-Powered Healthcare Assistant",
    subtitle: "Multimodal AI Healthcare Platform • Post-Discharge Monitoring",
    accent: "#FF90E8",
    badge: "SPOTLIGHT",
    bullets: [
      "Designed a multimodal AI-powered healthcare platform for post-discharge patient monitoring, integrating conversational symptom assessment, medical image analysis, and IoT-based vital monitoring.",
      "Proposed an LLM-powered RAG pipeline for context-aware symptom triage and personalized healthcare guidance using clinical knowledge sources.",
      "Designed a predictive health-monitoring architecture leveraging LSTM-based time-series forecasting to identify potential health risks from continuous vital-sign data.",
      "Architected an integrated emergency-response workflow connecting patient alerts, hospital dashboards, ambulance dispatch, and nearby pharmacy services.",
    ],
    tech: [
      "React.js",
      "Python",
      "FastAPI",
      "LLMs",
      "RAG",
      "Computer Vision",
      "IoT",
      "MQTT",
    ],
    type: "healthconnect",
  },
  {
    id: "ai-anveshana",
    number: "02",
    title: "AI Anveshana – Exoplanet AI Platform",
    subtitle: "NASA Space Apps Global Nominee • Full-Stack AI & 3D",
    accent: "#A3E635",
    badge: "NASA NOMINEE",
    link: "https://ai-anveshana.vercel.app",
    linkLabel: "ai-anveshana.vercel.app",
    bullets: [
      "Built a Next.js App Router application with REST APIs serving 14,000+ exoplanet records (Kepler, K2, TESS), with a Gemini-powered scientific assistant using structured JSON responses.",
      "Optimized Three.js rendering using GPU instancing, reducing visualization load time from 10 seconds to approximately 200 milliseconds at a smooth 60 FPS.",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Gemini API",
      "PostgreSQL",
      "Flask",
      "XGBoost",
      "Three.js",
    ],
    type: "exoplanet",
  },
  {
    id: "fraud-detection",
    number: "03",
    title: "AI-Based Fraud Detection System",
    subtitle: "Machine Learning • Classification Pipeline",
    accent: "#FF8A5B",
    badge: "ML / AI",
    bullets: [
      "Built an AI-powered fraud detection system using Machine Learning.",
      "Implemented data preprocessing, model training, and model evaluation.",
      "Structured a reproducible workflow with Python scientific libraries and Git version control.",
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Git"],
    type: "fraud",
  },
];

export const EDUCATION = [
  {
    degree: "B.Tech, CSE (Cyber Security)",
    institution: "Dayananda Sagar University",
    period: "Expected 2027",
    score: "CGPA: 6.87 / 10",
    accent: "#FFDB58",
    tag: "UNDERGRADUATE",
    details: "Specializing in Cybersecurity with core coursework in DSA, OOP, DBMS, Operating Systems, and Computer Networks.",
  },
  {
    degree: "Pre-University Course (PUC)",
    institution: "Narayana PU College",
    period: "Completed",
    score: "92.3%",
    accent: "#FF90E8",
    tag: "HIGHER SECONDARY",
    details: "Strong academic foundation in mathematics, physics, and analytical problem-solving.",
  },
  {
    degree: "SSLC (Secondary School)",
    institution: "Achiever's Academy, Bangalore",
    period: "Completed",
    score: "84%",
    accent: "#A3E635",
    tag: "SECONDARY",
    details: "Built consistent academic discipline and early curiosity for computers and technology.",
  },
];

export const CERTIFICATIONS = [
  {
    title: "SQL Certificate",
    issuer: "HackerRank",
    accent: "#69D2E7",
    code: "CERT-01",
    topic: "Relational Queries & Joins",
  },
  {
    title: "AWS Academy Cloud Security Fundamentals",
    issuer: "AWS Academy",
    accent: "#FFDB58",
    code: "CERT-02",
    topic: "Cloud IAM & Security Basics",
  },
  {
    title: "Programming Fundamentals using Python",
    issuer: "Infosys Springboard",
    accent: "#C4B5FD",
    code: "CERT-03",
    topic: "Python Core & Logic",
  },
];
