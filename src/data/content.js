/*
 * What: Identity and general copy: profile, skills, experience, education, extensions, shortcuts and terminal welcome text.
 * Why it exists: A single source of truth means one edit updates the home, about, contact and terminal pages at once.
 */

export const profile = {
  firstName: "Souren",
  name: "Souren Roy",
  initials: "SR",
  role: "Software Developer",
  focus: "MERN stack",
  location: "India",
  timezone: "IST (UTC+5:30)",
  email: "sourenroy.in@gmail.com",
  github: "https://github.com/sourenroy-in",
  linkedin: "https://www.linkedin.com/in/sourenroy-in",
  publicRepos: 6,
  availability: "Open to work",
  tagline:
    "Software developer building clean, useful web products with the MERN stack.",
  intro:
    "I’m Souren Roy, a software developer who enjoys turning ideas into simple, working web apps. I build with React, Node.js, Express, and MongoDB, and I care about clear UI, solid basics, and steady improvement.",
  bio: [
    "I build practical projects that show how I think and work. Hirefast is a full-stack job portal with role-based flows, and TaskTracker CLI is a small Node.js tool built with no extra dependencies.",
    "I also learn in public. My GitHub includes web practice projects and coding exercises in Java, Python, and C — a clear record of how I keep growing as a developer.",
  ],
  quickFacts: [
    { label: "Role", value: "Software Developer" },
    { label: "Focus", value: "MERN stack web apps" },
    { label: "Location", value: "India (IST)" },
    { label: "Public repos", value: "6 on GitHub" },
    { label: "Email", value: "sourenroy.in@gmail.com" },
  ],
  socials: [
    {
      id: "github",
      label: "GitHub",
      handle: "@sourenroy-in",
      url: "https://github.com/sourenroy-in",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "sourenroy-in",
      url: "https://www.linkedin.com/in/sourenroy-in",
    },
    {
      id: "email",
      label: "Email",
      handle: "sourenroy.in@gmail.com",
      url: "mailto:sourenroy.in@gmail.com",
    },
  ],
};

export const skillGroups = [
  {
    id: "frontend",
    title: "Frontend",
    icon: "layout",
    color: "#4daafc",
    skills: ["React", "JavaScript", "HTML", "CSS", "Responsive UI", "Vite"],
  },
  {
    id: "backend",
    title: "Backend",
    icon: "server",
    color: "#89d185",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "JWT auth",
      "File handling",
      "npm",
    ],
  },
  {
    id: "data",
    title: "Data",
    icon: "database",
    color: "#e2c08d",
    skills: ["MongoDB", "Mongoose", "Data modeling", "CRUD", "Indexes"],
  },
  {
    id: "languages",
    title: "Languages & tools",
    icon: "wrench",
    color: "#d2a8ff",
    skills: ["Java", "Python", "C", "Git", "GitHub", "CLI"],
  },
];

export const experience = [
  {
    period: "2026 - Now",
    role: "Software Developer (Projects)",
    company: "Personal projects",
    location: "Remote / India",
    description:
      "Building full-stack web projects with React, Node.js, Express, and MongoDB. Created Hirefast, a job portal with role-based workflows, and TaskTracker CLI, a zero-dependency Node.js command-line tool.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    period: "2026",
    role: "Web Development Practice",
    company: "WebDEV-Journey",
    location: "GitHub",
    description:
      "Practised HTML, CSS, and JavaScript through hands-on exercises and small UI builds, keeping progress public and consistent.",
    stack: ["HTML", "CSS", "JavaScript"],
  },
  {
    period: "2026",
    role: "Programming Foundations",
    company: "Java, Python & C practice",
    location: "GitHub",
    description:
      "Strengthened core programming fundamentals through regular practice in Java, Python, and C, with exercises documented in public repositories.",
    stack: ["Java", "Python", "C"],
  },
];

export const education = {
  degree: "Self-directed learning",
  school: "Web development & programming",
  period: "2026 - Present",
  note: "Building projects and sharing practice work publicly on GitHub.",
};

export const funFacts = [
  "I like turning ideas into simple, working products.",
  "I keep my learning public so my progress is easy to see.",
  "I enjoy clean UI and code that is easy to understand.",
];

export const extensions = [
  {
    id: "react",
    name: "React",
    publisher: "Portfolio tools",
    description: "Component-based UI development with fast refresh.",
    version: "18.3.1",
    installs: "42.8M",
    rating: 4.8,
    icon: "react",
    color: "#61dafb",
    installed: true,
  },
  {
    id: "node",
    name: "Node.js",
    publisher: "Portfolio tools",
    description: "JavaScript runtime for backend and tooling.",
    version: "22.4.0",
    installs: "31.2M",
    rating: 4.7,
    icon: "node",
    color: "#89d185",
    installed: true,
  },
  {
    id: "mongodb",
    name: "MongoDB",
    publisher: "Portfolio tools",
    description: "Document database for flexible app data.",
    version: "1.42.0",
    installs: "8.1M",
    rating: 4.6,
    icon: "database",
    color: "#34d399",
    installed: true,
  },
  {
    id: "express",
    name: "Express",
    publisher: "Portfolio tools",
    description: "Minimal backend framework for APIs and servers.",
    version: "4.21.2",
    installs: "6.4M",
    rating: 4.5,
    icon: "server",
    color: "#e2c08d",
    installed: true,
  },
  {
    id: "javascript",
    name: "JavaScript",
    publisher: "Portfolio tools",
    description: "The language behind the web experiences I build.",
    version: "ES2024",
    installs: "56.3M",
    rating: 4.9,
    icon: "javascript",
    color: "#e2c08d",
    installed: true,
  },
  {
    id: "github",
    name: "GitHub",
    publisher: "Portfolio tools",
    description: "Version control and a home for my projects.",
    version: "0.98.0",
    installs: "38.9M",
    rating: 4.7,
    icon: "github",
    color: "#a78bfa",
    installed: true,
  },
];

export const initialChanges = [
  { path: "README.md", status: "M" },
  { path: "src/projects/hirefast.js", status: "M" },
  { path: ".env", status: "U" },
];

export const shortcuts = [
  { keys: ["Ctrl", "Shift", "P"], label: "Show all commands" },
  { keys: ["Ctrl", "P"], label: "Quick open a file" },
  { keys: ["Ctrl", "B"], label: "Toggle the side bar" },
  { keys: ["Ctrl", "J"], label: "Toggle the panel / terminal" },
  { keys: ["Ctrl", "Shift", "F"], label: "Search the portfolio" },
  { keys: ["Ctrl", "Shift", "E"], label: "Open the explorer" },
  { keys: ["Ctrl", "Shift", "G"], label: "Open source control" },
  { keys: ["Ctrl", "Shift", "X"], label: "Browse extensions" },
  { keys: ["F5"], label: "Start debugging" },
  { keys: ["Esc"], label: "Close a menu or dialog" },
];

export const terminalWelcome = [
  { text: 'Portfolio shell — type "help" and press Enter', kind: "dim" },
  { text: "PS D:\\souren-roy> npm run dev", kind: "command" },
  { text: "  VITE v6.0.7  ready in 312 ms", kind: "success" },
  { text: "  ➜  Local:   http://localhost:5173/", kind: "accent" },
  { text: "  press h + enter to show help", kind: "dim" },
];
