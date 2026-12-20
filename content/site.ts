/**
 * Portfolio copy lives here.
 * Replace the placeholder fields when you are ready — pages, color, and motion stay put.
 */

export const profile = {
  firstName: "Vasanth",
  lastName: "",
  monogram: "V",
  role: "Software & Infrastructure Engineer",
  roleLine: "Software &",
  roleWord: "Infrastructure",
  summary:
    "I design backend architectures, orchestrate infrastructure, and engineer automated workflows while exploring AI to transform complex systems into reliable and scalable technology.",
  /** Hero display lines — edit `summary` only for the paragraph; these stay fixed unless you change them on purpose. */
  heroHeadlineBold: "Nothing scales",
  heroHeadlineLight: "by accident.",
  statement: "Nothing scales by accident.",
  quote: "Everything begins with engineering.",
  objective:
    "Career objective goes here. Say what you want the next role, lab, or product to look like.",
  email: "you@email.com",
  phone: "+00 00000 00000",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  location: "Pollachi",
  nationality: "Add nationality",
  languages: "Languages you speak",
  availability: "Open to opportunities",
  cta: "Light Up the Talk",
  resumeHref: "/resume",
  /** Drop a file in /public and set this to "/portrait.jpg". Empty keeps the monogram frame. */
  photo: "",
};

export const navigation = [
  { href: "/#about", label: "About" },
  { href: "/#experience", label: "Work" },
  { href: "/#skills", label: "Skills" },
  { href: "/#projects", label: "Projects" },
  { href: "/#research", label: "Research" },
  { href: "/#achievements", label: "Awards" },
  { href: "/#certifications", label: "Certificates" },
  { href: "/#notes", label: "Notes" },
  { href: "/#contact", label: "Contact" },
] as const;

export const primaryNav = [
  navigation[0],
  navigation[1],
  navigation[3],
  navigation[8],
] as const;

export const stats = [
  { value: 8, suffix: "", label: "Sample projects" },
  { value: 4, suffix: "", label: "Sample years" },
  { value: 3, suffix: "", label: "Sample papers" },
  { value: 8, suffix: "", label: "Skill groups" },
];

export const education = [
  {
    school: "University Name",
    credential: "Degree, Major",
    years: "20XX — 20XX",
    detail: "One line on focus, thesis, or honors. Replace with your record.",
  },
  {
    school: "College Name",
    credential: "Earlier credential",
    years: "20XX — 20XX",
    detail: "Optional second entry. Delete it if you only want one.",
  },
];

export const specializations = [
  {
    title: "Product engineering",
    detail: "Interfaces, design systems, and the front of the stack.",
  },
  {
    title: "Backend systems",
    detail: "APIs, data models, and services that stay boring in production.",
  },
  {
    title: "Cloud and delivery",
    detail: "Environments, pipelines, and the path from commit to release.",
  },
  {
    title: "Applied research",
    detail: "Notes, prototypes, and writing around emerging tools.",
  },
];

export const interests = [
  "Distributed systems",
  "Developer experience",
  "Interface craft",
  "Applied AI",
  "Technical writing",
  "Open source",
];

export const aboutStory = {
  kicker: "01 / Who I am",
  headline: ["I don't just", "build applications."],
  status: ["Profile", "Active"],
  curiosityLabel: "The curiosity",
  curiosityTitle: "I want to understand what happens beneath the surface.",
  paragraphs: [
    "I started with software development. Over time, my curiosity expanded beyond writing code into understanding how applications communicate, how data moves, how infrastructure operates, and what makes systems reliable.",
    "From building backend architectures and developing full-stack applications to automating deployments, exploring cloud infrastructure, and experimenting with artificial intelligence, I enjoy understanding the engineering behind every layer.",
    "I don't just want to make things work. I want to understand how they work, optimize how they perform, and discover what happens when things break.",
  ],
  questionsLabel: "Questions I keep near",
  questions: [
    "What happens between an API request and its response?",
    "How do distributed services communicate reliably?",
    "What makes an application survive real-world traffic?",
    "How does code transform into a production-ready system?",
    "How can artificial intelligence make software smarter?",
  ],
  profileLabel: "Engineer_profile",
  profileMeta: "Readonly / 2026",
  fields: [
    { label: "Name", value: "Vasanth M" },
    { label: "Role", value: "Backend & Infrastructure Engineer" },
    { label: "Mode", value: "Building / Experimenting / Learning" },
  ],
  stackLabel: "Stack / Active tools",
  footnote: "Simple language / Deep questions",
};

export type TechItem = {
  name: string;
  icon?: string;
  mark?: "wireshark" | "grafana";
};

export const technologies: TechItem[] = [
  { name: "C++", icon: "devicon-cplusplus-plain" },
  { name: "Python", icon: "devicon-python-plain" },
  { name: "Java", icon: "devicon-java-plain" },
  { name: "JavaScript", icon: "devicon-javascript-plain" },
  { name: "FastAPI", icon: "devicon-fastapi-plain" },
  { name: "Node.js", icon: "devicon-nodejs-plain" },
  { name: "Express", icon: "devicon-express-original" },
  { name: "React", icon: "devicon-react-original" },
  { name: "HTML5", icon: "devicon-html5-plain" },
  { name: "CSS3", icon: "devicon-css3-plain" },
  { name: "MongoDB", icon: "devicon-mongodb-plain" },
  { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
  { name: "MySQL", icon: "devicon-mysql-plain" },
  { name: "Firebase", icon: "devicon-firebase-plain" },
  { name: "AWS", icon: "devicon-amazonwebservices-plain" },
  { name: "Linux", icon: "devicon-linux-plain" },
  { name: "Docker", icon: "devicon-docker-plain" },
  { name: "Kubernetes", icon: "devicon-kubernetes-plain" },
  { name: "Apache Airflow", icon: "devicon-apacheairflow-plain" },
  { name: "RabbitMQ", icon: "devicon-rabbitmq-plain" },
  { name: "Prometheus", icon: "devicon-prometheus-line" },
  { name: "Grafana", icon: "devicon-grafana-plain", mark: "grafana" },
  { name: "Wireshark", mark: "wireshark" },
];

export type ExperienceItem = {
  start: string;
  end: string;
  duration: string;
  company: string;
  location: string;
  role: string;
  latest?: boolean;
  certificateHref?: string;
  certificateSrc?: string;
  /** Optional file in /public, for example "/logos/company.svg". */
  logoSrc?: string;
  responsibilities: string[];
  contributions: string[];
  technologies: string[];
  accomplishments: string[];
};

export const experience: ExperienceItem[] = [
  {
    start: "Aug 2026",
    end: "Oct 2026",
    duration: "3 months",
    company: "Habsy Technologies",
    location: "Coimbatore",
    role: "Backend Developer Intern",
    latest: true,
    certificateHref: "https://drive.google.com/drive/folders/1klr-CLI883d58QfIHJxKzpTtc0ExoDSJ",
    certificateSrc: "/certificates/habsy.jpg",
    responsibilities: [
      "Developed backend features and REST APIs for a medical records management application.",
      "Implemented prescription reminders, temporary doctor sharing, health timeline filters and document management.",
      "Worked on MongoDB indexing, Typesense search, Celery background tasks and API performance optimization.",
    ],
    contributions: [],
    technologies: ["Python", "Flask", "MongoDB", "Celery", "RabbitMQ", "Typesense", "REST APIs"],
    accomplishments: [],
  },
  {
    start: "Dec 2025",
    end: "Dec 2025",
    duration: "1 month",
    company: "Aptitude Guru Hem",
    location: "Coimbatore",
    role: "MERN Stack Intern",
    certificateHref: "https://drive.google.com/drive/folders/1pWtDhcKZHbjM2eRD5jA8mO975aeasJZN",
    certificateSrc: "/certificates/aptitude.jpg",
    responsibilities: [
      "Completed a MERN Stack internship with a capstone project.",
      "Gained hands-on exposure to full-stack application development.",
      "Practiced building web applications using the MERN technology stack.",
    ],
    contributions: [],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    accomplishments: [],
  },
  {
    start: "Jun 2025",
    end: "Aug 2025",
    duration: "3 months",
    company: "RudraFusion Private Limited",
    location: "Vijayawada",
    role: "Full Stack Development Intern",
    certificateHref: "https://drive.google.com/drive/folders/1pWtDhcKZHbjM2eRD5jA8mO975aeasJZN",
    certificateSrc: "/certificates/rudrafusion.jpg",
    responsibilities: [
      "Completed an internship focused on full-stack web development.",
      "Gained practical exposure to frontend and backend development concepts.",
      "Strengthened web development skills through internship assignments.",
    ],
    contributions: [],
    technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    accomplishments: [],
  },
];

export const milestones = [
  {
    year: "20XX",
    title: "Recent chapter",
    detail:
      "A short paragraph on the current stretch of your career. Replace the year and the story.",
  },
  {
    year: "20XX",
    title: "Where it started",
    detail:
      "A short paragraph on the earlier stretch. Keep it concrete: tools, products, what changed.",
  },
];

export const journey =
  "A paragraph for the long view. How you moved from the first role to the work you want now. This is the narrative under the timeline.";

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "Java"],
  },
  {
    title: "Frontend Development",
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    title: "Backend Development",
    items: ["Node.js", "REST", "GraphQL", "Auth", "API design"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis", "Data modeling"],
  },
  {
    title: "Cloud Computing",
    items: ["AWS", "Vercel", "Object storage", "Serverless"],
  },
  {
    title: "DevOps and Infrastructure",
    items: ["Docker", "CI/CD", "Linux", "Nginx"],
  },
  {
    title: "AI and Emerging Technologies",
    items: ["LLM applications", "Embeddings", "Evaluation", "Prototyping"],
  },
  {
    title: "Developer Tools",
    items: ["Git", "GitHub", "VS Code", "Figma", "Postman"],
  },
];

export type Project = {
  slug: string;
  name: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string[];
  stack: string[];
  features: string[];
  github: string;
  live: string;
};

export const projects: Project[] = [
  {
    slug: "project-atlas",
    name: "Project Atlas",
    overview:
      "One sentence on what this product is. Replace with the real overview.",
    problem:
      "The constraint or failure this project had to remove. Be specific when you fill this in.",
    solution:
      "What you built in response, and the part of it that was yours.",
    architecture: ["Web client", "Application API", "Primary database"],
    stack: ["Next.js", "TypeScript", "PostgreSQL"],
    features: [
      "Feature one",
      "Feature two",
      "Feature three",
    ],
    github: "https://github.com/",
    live: "https://example.com",
  },
  {
    slug: "project-north",
    name: "Project North",
    overview: "A second featured build. Swap in the real product name and purpose.",
    problem: "What was slow, unclear, or missing before this existed.",
    solution: "The approach you took, including the tradeoff you accepted.",
    architecture: ["Interface", "Service layer", "Cache and data"],
    stack: ["React", "Node.js", "Redis"],
    features: ["Feature one", "Feature two", "Feature three"],
    github: "https://github.com/",
    live: "https://example.com",
  },
  {
    slug: "project-harbor",
    name: "Project Harbor",
    overview: "A third slot for a tool, research demo, or client build.",
    problem: "The operational or user problem.",
    solution: "How the system is shaped, in plain language.",
    architecture: ["Client", "Workers", "Storage"],
    stack: ["Python", "Docker", "Cloud"],
    features: ["Feature one", "Feature two", "Feature three"],
    github: "https://github.com/",
    live: "https://example.com",
  },
];

export type Paper = {
  title: string;
  domain: string;
  abstract: string;
  venue: string;
  year: string;
  links: { label: string; href: string }[];
  contributions: string[];
};

export const research: Paper[] = [
  {
    title: "Research title goes here",
    domain: "Research domain",
    abstract:
      "Abstract placeholder. Four or five sentences on the question, the method, and what the work showed. Replace this with the real abstract or a faithful short version.",
    venue: "Journal, conference, or preprint venue",
    year: "20XX",
    links: [
      { label: "Paper", href: "https://example.com" },
      { label: "PDF", href: "https://example.com" },
    ],
    contributions: [
      "Your specific contribution.",
      "A second contribution: method, data, or writing.",
    ],
  },
  {
    title: "Second research title",
    domain: "Adjacent domain",
    abstract:
      "Another abstract slot so the publications layout has rhythm. Delete this entry if you only have one paper.",
    venue: "Venue name",
    year: "20XX",
    links: [{ label: "Paper", href: "https://example.com" }],
    contributions: ["What you added to this work."],
  },
];

export type Achievement = {
  category: string;
  title: string;
  year: string;
  detail: string;
};

export const achievements: Achievement[] = [
  {
    category: "Hackathon achievements",
    title: "Hackathon name",
    year: "20XX",
    detail: "Placement, what you built, and who you built it with.",
  },
  {
    category: "National Entrepreneurship Challenge",
    title: "Challenge name",
    year: "20XX",
    detail: "The venture or problem you took in, and how far it went.",
  },
  {
    category: "College leadership positions",
    title: "Role, organization",
    year: "20XX",
    detail: "What the role was responsible for.",
  },
  {
    category: "Technical competitions",
    title: "Competition name",
    year: "20XX",
    detail: "Rank, problem set, or project you entered.",
  },
  {
    category: "Event organization",
    title: "Event name",
    year: "20XX",
    detail: "Scale of the event and the part you organized.",
  },
];

export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verifyUrl: string;
};

export const certifications: Certificate[] = [
  {
    title: "Certificate title",
    issuer: "Issuing organization",
    date: "Month 20XX",
    credentialId: "CREDENTIAL-ID",
    verifyUrl: "https://example.com",
  },
  {
    title: "Second certificate",
    issuer: "Issuing organization",
    date: "Month 20XX",
    credentialId: "CREDENTIAL-ID",
    verifyUrl: "https://example.com",
  },
  {
    title: "Third certificate",
    issuer: "Issuing organization",
    date: "Month 20XX",
    credentialId: "CREDENTIAL-ID",
    verifyUrl: "https://example.com",
  },
];

export type Note = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readingTime: string;
  body: string[];
};

export const notes: Note[] = [
  {
    slug: "programming-note",
    category: "Programming tutorials",
    title: "Note title — programming",
    excerpt: "A one-line description of the tutorial you will publish here.",
    readingTime: "6 min",
    body: [
      "Opening paragraph. State the idea and who it is for.",
      "The middle. Walk through the concept without dumping a whole course into the template.",
      "Close with what the reader should try next.",
    ],
  },
  {
    slug: "backend-note",
    category: "Backend development",
    title: "Note title — backend",
    excerpt: "A placeholder for an API, service, or architecture note.",
    readingTime: "8 min",
    body: [
      "What the service is responsible for.",
      "How the boundaries are drawn.",
      "What you would change on a second pass.",
    ],
  },
  {
    slug: "cloud-note",
    category: "Cloud and DevOps",
    title: "Note title — cloud and delivery",
    excerpt: "A placeholder for pipelines, environments, or infrastructure.",
    readingTime: "7 min",
    body: [
      "The environment this note is about.",
      "The delivery path from commit to running software.",
      "The failure you designed around.",
    ],
  },
  {
    slug: "linux-note",
    category: "Linux",
    title: "Note title — Linux",
    excerpt: "A placeholder for a shell, process, or server note.",
    readingTime: "5 min",
    body: [
      "The command or concept.",
      "When you reach for it.",
      "The mistake it helps you avoid.",
    ],
  },
  {
    slug: "database-note",
    category: "Database concepts",
    title: "Note title — databases",
    excerpt: "A placeholder for modeling, indexes, or queries.",
    readingTime: "7 min",
    body: [
      "The data question.",
      "The model you chose.",
      "How you would check that it stays fast.",
    ],
  },
  {
    slug: "dsa-note",
    category: "DSA and interview preparation",
    title: "Note title — DSA",
    excerpt: "A placeholder for a pattern you want to teach clearly.",
    readingTime: "9 min",
    body: [
      "The pattern, in one paragraph.",
      "A small example and the invariant that matters.",
      "How you practice it before an interview.",
    ],
  },
];

export function fullName() {
  return [profile.firstName, profile.lastName].filter(Boolean).join(" ");
}
