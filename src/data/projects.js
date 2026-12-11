// What: the six portfolio projects, their details, and helpers that build project pages.
// Why it exists: projects have a richer shape than general text and feed every view at once.
// Project content taken from the public GitHub account github.com/sourenroy-in.
// Each object mirrors the shape of a MongoDB document, so a future API could serve the same data.
const projects = [
  {
    id: "hirefast",
    name: "Hirefast",
    repo: "Hirefast",
    tagline: "A job portal where seekers, recruiters and admins meet.",
    blurb:
      "A full-stack job portal with separate flows for job seekers, recruiters and admins — browse jobs, apply with a resume and review applicants.",
    description:
      "Hirefast is a job portal built with MongoDB, Express, React and Node.js. Job seekers register, browse open roles, upload a resume and track the jobs they have applied for. Recruiters post openings, see applicants and download their resumes, while admins review and approve job posts before they go live. The project was built by a small team, and the full repository is public on GitHub.",
    year: 2026,
    status: "Open source",
    role: "Full-stack team project",
    accent: "violet",
    icon: "tasks",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "CSS"],
    features: [
      "Seeker accounts with job browsing, resume upload and application history",
      "Recruiter dashboard for posting jobs and reviewing applicants",
      "Admin review and approval before a job post goes live",
      "Role-aware token login so each account sees its own workspace",
      "Resume files stored in MongoDB, up to 5 MB each",
    ],
    metrics: [
      { value: "3", label: "user roles" },
      { value: "5 MB", label: "resume upload limit" },
      { value: "3", label: "demo accounts seeded" },
    ],
    demo: "",
    source: "https://github.com/sourenroy-in/Hirefast",
    featured: true,
  },
  {
    id: "tasktracker-cli",
    name: "TaskTracker CLI",
    repo: "TaskTracker-CLI",
    tagline: "A zero-dependency task tracker for the terminal.",
    blurb:
      "A small Node.js command line app for adding, listing and deleting daily tasks, with everything saved between runs.",
    description:
      "Task Tracker CLI is a lightweight, zero-dependency command line app built with pure Node.js. Every task gets a unique auto-incrementing ID, the list shows its current status, and tasks can be deleted safely by ID. Data persists between runs through Node’s native file system module, so the tool stays useful without a database or any extra packages.",
    year: 2026,
    status: "Open source",
    role: "Node.js CLI project",
    accent: "emerald",
    icon: "terminal",
    tech: ["Node.js", "JavaScript", "CLI", "File System"],
    features: [
      "Add tasks with unique auto-incrementing IDs",
      "List every task with a live status icon",
      "Delete a task safely by its ID",
      "Persistent storage through the native fs module",
      "No runtime dependencies to install",
    ],
    metrics: [
      { value: "0", label: "runtime dependencies" },
      { value: "3", label: "core commands" },
      { value: "1", label: "local data file" },
    ],
    demo: "",
    source: "https://github.com/sourenroy-in/TaskTracker-CLI",
    featured: true,
  },
  {
    id: "webdev-journey",
    name: "WebDEV Journey",
    repo: "WebDEV-Journey",
    tagline: "A public notebook for learning the web.",
    blurb:
      "HTML, CSS and JavaScript exercises collected as I work through web development, one small build at a time.",
    description:
      "WebDEV-Journey is the repository I use to document my web development learning. It collects HTML, CSS and JavaScript practice files, small interface experiments and the notes that go with each topic. Keeping the journey public makes progress easy to see and gives me a place to revisit the basics.",
    year: 2026,
    status: "Learning",
    role: "Learning journal",
    accent: "sky",
    icon: "code",
    tech: ["HTML", "CSS", "JavaScript"],
    features: [
      "HTML, CSS and JavaScript practice files",
      "Small interface experiments as new topics come up",
      "Notes and examples kept together in one public repo",
      "A visible record of progress over time",
    ],
    metrics: [
      { value: "3", label: "web languages" },
      { value: "2026", label: "journey started" },
      { value: "Public", label: "learning in the open" },
    ],
    demo: "",
    source: "https://github.com/sourenroy-in/WebDEV-Journey",
    featured: false,
  },
  {
    id: "java",
    name: "Java Practice",
    repo: "Java",
    tagline: "Daily Java exercises, kept in public.",
    blurb:
      "A growing collection of Java programs and exercises from my ongoing language practice.",
    description:
      "The Java repository is my day-to-day practice space for the language. It holds small programs and exercises built while working through new concepts, and it grows as I cover more ground. It is an honest learning archive rather than a finished product.",
    year: 2026,
    status: "Learning",
    role: "Learning repository",
    accent: "amber",
    icon: "repo",
    tech: ["Java"],
    features: [
      "Small programs written while learning Java",
      "Exercises grouped as new topics are covered",
      "A public record that grows over time",
      "Source available to read on GitHub",
    ],
    metrics: [
      { value: "Java", label: "language" },
      { value: "2026", label: "last active" },
      { value: "Public", label: "on GitHub" },
    ],
    demo: "",
    source: "https://github.com/sourenroy-in/Java",
    featured: false,
  },
  {
    id: "python",
    name: "Python Practice",
    repo: "Python",
    tagline: "A daily Python practice log.",
    blurb:
      "Small Python programs and exercises collected while learning the language, one day at a time.",
    description:
      "The Python repository collects my daily Python practice. It is a straightforward archive of small programs and exercises, written while working through the language step by step. Each file is a snapshot of a topic being learned rather than a polished library.",
    year: 2026,
    status: "Learning",
    role: "Learning repository",
    accent: "indigo",
    icon: "repo",
    tech: ["Python"],
    features: [
      "Daily Python programs and exercises",
      "Topics saved as small, readable files",
      "A steady public record of practice",
      "Source available to read on GitHub",
    ],
    metrics: [
      { value: "Python", label: "language" },
      { value: "2026", label: "last active" },
      { value: "Public", label: "on GitHub" },
    ],
    demo: "",
    source: "https://github.com/sourenroy-in/Python",
    featured: false,
  },
  {
    id: "c-learning",
    name: "C Learning",
    repo: "C-Learning",
    tagline: "Learning C from the ground up.",
    blurb:
      "A collection of C programs and exercises from my first steps with the language.",
    description:
      "C-Learning is where I keep my C exercises and small programs. It follows the topics I work through, from the basics into larger examples. The repository stays public so the path is visible and every old exercise is easy to find again.",
    year: 2026,
    status: "Learning",
    role: "Learning repository",
    accent: "rose",
    icon: "repo",
    tech: ["C"],
    features: [
      "C programs built while learning the language",
      "Exercises kept in the order they were studied",
      "A visible record of the fundamentals",
      "Source available to read on GitHub",
    ],
    metrics: [
      { value: "C", label: "language" },
      { value: "2026", label: "last active" },
      { value: "Public", label: "on GitHub" },
    ],
    demo: "",
    source: "https://github.com/sourenroy-in/C-Learning",
    featured: false,
  },
];

export default projects;

export const projectById = (id) =>
  projects.find((project) => project.id === id);

export const projectCode = (project) => `// src/projects/${project.id}.js
// The card shown in the portfolio is generated from this object.

const ${project.id.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())} = {
  name: "${project.name}",
  tagline: "${project.tagline}",
  repo: "${project.repo}",
  year: ${project.year},
  status: "${project.status.toLowerCase()}",
  role: "${project.role}",
  stack: [
${project.tech.map((tech) => `    "${tech}"`).join(",\n")}
  ],
  links: {
${project.demo ? `    demo: "${project.demo}",\n` : ""}    source: "${project.source}",
  },
  highlights: [
${project.features.map((feature) => `    "${feature}"`).join(",\n")}
  ],
};

export default ${project.id.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())};
`;
