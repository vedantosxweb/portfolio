// ============================================================
// Portfolio Data — Single source of truth for all content
// ============================================================

export const personalInfo = {
  name: "Vedant Singla",
  title: "Full Stack Engineer & AI Systems Builder",
  tagline:
    "Building AI agents, real-time systems, and scalable backend architectures.",
  location: "Barnala, Punjab, India",
  email: "vedantosx@gmail.com",
  phone: "+91-9914826813",
  github: "https://github.com/vedantosxweb",
  linkedin: "https://linkedin.com/in/vedant-singla",
};

export const aboutText =
  "Full-stack engineer specialising in TypeScript and JavaScript, building production AI agent systems, real-time WebSocket architectures, and cloud-deployed backend services.";

export const aboutHighlights = [
  "AI-powered reception agent",
  "Real-time arbitrage system",
  "AWS backend services",
];

export interface Project {
  id: string;
  title: string;
  description: string;
  features?: string[];
  techStack: string[];
  metrics?: string[];
  liveUrl?: string;
  githubUrl?: string;
  gradient: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: "ai-reception",
    title: "AI Reception Agent",
    description:
      "AI-powered receptionist system handling real-time conversations with low latency and automated responses.",
    features: [
      "<300ms latency",
      "WebSocket-based architecture",
      "LLM integration",
      "Multi-session handling",
    ],
    techStack: ["Next.js", "TypeScript", "WebSocket", "LLM APIs", "Prisma"],
    metrics: ["<300ms", "Real-time", "Multi-session"],
    liveUrl: "https://ai-receptionist-saas-flame.vercel.app/",
    githubUrl: "https://github.com/vedantosxweb",
    gradient: "from-violet-600 to-indigo-600",
    icon: "🤖",
  },
  {
    id: "ignos",
    title: "Ignos",
    description:
      "Modern web application showcasing scalable frontend + backend integration and production-ready deployment.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    liveUrl: "https://ignos.vercel.app/",
    githubUrl: "https://github.com/vedantosxweb",
    gradient: "from-cyan-500 to-blue-600",
    icon: "🌐",
  },
  {
    id: "arbitragex",
    title: "ArbitrageX",
    description:
      "Real-time arbitrage detection platform across multiple crypto exchanges.",
    features: [
      "5+ exchange APIs",
      "<50ms data propagation",
      "Microservices architecture",
      "WebSocket streams",
    ],
    techStack: ["Node.js", "WebSocket", "Redis", "Docker", "Kafka"],
    metrics: ["5+ exchanges", "<50ms latency", "Microservices"],
    githubUrl: "https://github.com/vedantosxweb",
    gradient: "from-emerald-500 to-teal-600",
    icon: "📊",
  },
  {
    id: "aws-backend",
    title: "AWS Backend Service",
    description:
      "Production backend deployed on AWS EC2 with secure API architecture.",
    techStack: ["AWS EC2", "Node.js", "Express", "S3", "CI/CD"],
    githubUrl: "https://github.com/vedantosxweb",
    gradient: "from-orange-500 to-amber-600",
    icon: "☁️",
  },
  {
    id: "shopease",
    title: "ShopEase",
    description:
      "Full-stack e-commerce platform with authentication and payments.",
    techStack: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
    githubUrl: "https://github.com/vedantosxweb",
    gradient: "from-pink-500 to-rose-600",
    icon: "🛒",
  },
  {
    id: "securecli",
    title: "SecureCLI Bot",
    description: "Linux automation bot with plugin-based architecture.",
    techStack: ["Python", "Linux", "Shell", "Plugin System"],
    githubUrl: "https://github.com/vedantosxweb",
    gradient: "from-slate-500 to-zinc-600",
    icon: "🔒",
  },
];

export interface SkillCategory {
  name: string;
  skills: string[];
  color: string;
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "C++", "SQL"],
    color: "#818cf8",
  },
  {
    name: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "Spring Boot",
      "REST APIs",
      "Microservices",
    ],
    color: "#34d399",
  },
  {
    name: "Real-Time",
    skills: ["WebSocket", "Event-driven", "Streaming APIs"],
    color: "#f472b6",
  },
  {
    name: "AI",
    skills: ["LLM APIs", "Prompt Engineering", "AI Agents"],
    color: "#a78bfa",
  },
  {
    name: "Cloud",
    skills: ["AWS (EC2, S3)", "CI/CD", "Docker"],
    color: "#fb923c",
  },
  {
    name: "Databases",
    skills: ["MySQL", "MongoDB", "Firebase"],
    color: "#38bdf8",
  },
  {
    name: "Tools",
    skills: ["Git", "Postman", "IntelliJ", "VS Code", "Kafka"],
    color: "#fbbf24",
  },
];

export const experience = {
  role: "Self-directed Backend & AI Engineer",
  period: "2024–Present",
  highlights: [
    "Built 5+ production systems",
    "Real-time architectures",
    "AI agent systems",
  ],
};

export const education = {
  degree: "B.E. Computer Science",
  year: "2027",
  institution: "Chitkara University",
};

// Fallback GitHub repos data
export interface GitHubRepo {
  name: string;
  description: string;
  stars: number;
  language: string;
  url: string;
}

export const fallbackRepos: GitHubRepo[] = [
  {
    name: "ai-receptionist-saas",
    description: "AI-powered receptionist SaaS with real-time conversations",
    stars: 2,
    language: "TypeScript",
    url: "https://github.com/vedantosxweb/ai-receptionist-saas",
  },
  {
    name: "ignos",
    description: "Modern web application with scalable architecture",
    stars: 1,
    language: "TypeScript",
    url: "https://github.com/vedantosxweb/ignos",
  },
  {
    name: "ArbitrageX",
    description: "Real-time crypto arbitrage detection platform",
    stars: 3,
    language: "JavaScript",
    url: "https://github.com/vedantosxweb/ArbitrageX",
  },
  {
    name: "ShopEase",
    description: "Full-stack e-commerce platform",
    stars: 1,
    language: "JavaScript",
    url: "https://github.com/vedantosxweb/ShopEase",
  },
  {
    name: "SecureCLI",
    description: "Linux automation bot with plugin architecture",
    stars: 0,
    language: "Python",
    url: "https://github.com/vedantosxweb/SecureCLI",
  },
  {
    name: "aws-backend-service",
    description: "Production backend on AWS EC2",
    stars: 0,
    language: "JavaScript",
    url: "https://github.com/vedantosxweb/aws-backend-service",
  },
];

export const navItems = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "GitHub", href: "#github" },
  { label: "Contact", href: "#contact" },
];
