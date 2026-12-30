export const profile = {
  name: "Venkata Sumanth Kanugula",
  role: "Full Stack Developer",
  stack: "React.js, Next.js, Node.js, Express.js and TypeScript",
  location: "Hyderabad, India",
  site: "https://portfolio-venkata-sumanth.vercel.app",
  email: "venkatasumanth28@gmail.com",
  github: "https://github.com/venkata-sumanth-kanugula",
  linkedin: "https://www.linkedin.com/in/venkata-sumanth-kanugula",
  intro:
    "I turn product ideas into fast web apps with React, Next.js and Node.js, from the first screen to cloud deployment, with AI built in.",
  about: [
    "I'm a Full Stack Developer with 5+ years of experience building web applications with React.js, Next.js, Node.js and Express.js. I work across the stack: REST APIs, microservices, and real-time integrations with Server-Sent Events, Twilio and Firebase Cloud Messaging.",
    "I ship unit-tested code with Jest and Vitest in Agile teams, and use AI-assisted engineering with Claude Code, Cursor and Codex to deliver faster.",
  ],
};

export const coreStack = [
  {
    layer: "Interface",
    items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    layer: "Services",
    items: ["Node.js", "Express.js", "Apache Kafka", "Socket.IO"],
  },
  { layer: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "Firebase"] },
  { layer: "Cloud", items: ["AWS", "Docker", "Kubernetes", "GitHub Actions"] },
  { layer: "AI", items: ["OpenAI API", "LangChain", "Claude Code", "Cursor"] },
];

export const stats = [
  { value: "5+", label: "years of experience" },
  { value: "90%", label: "page load time cut in a Next.js migration" },
  { value: "30%", label: "faster delivery with AI-assisted engineering" },
  { value: "80%+", label: "unit test coverage on 30+ UI components" },
];

export type IProjectVisual =
  | {
      kind: "steps";
      steps: {
        title: string;
        detail: string;
        logo?: string;
        icon?: "split" | "lazy" | "memo" | "users" | "chart" | "growth";
      }[];
    }
  | {
      kind: "bars";
      caption: string;
      bars: {
        label: string;
        logo: string;
        percent: number;
        highlight?: boolean;
      }[];
    };

export interface IProject {
  title: string;
  company: string;
  visual: IProjectVisual;
  description: string;
  tags: string[];
}

export const projects: IProject[] = [
  {
    title: "Generative AI features",
    company: "Ova Innovation Labs",
    visual: {
      kind: "steps",
      steps: [
        {
          logo: "PostgreSQL",
          title: "PostgreSQL + pgvector",
          detail: "Documents stored as vector embeddings",
        },
        {
          logo: "LangChain",
          title: "LangChain",
          detail: "Retrieval and multi-agent workflows",
        },
        {
          logo: "OpenAI API",
          title: "OpenAI API",
          detail: "Answers and structured JSON output",
        },
      ],
    },
    description:
      "Template generation with structured JSON outputs and SSE streaming, multi-agent workflows, and Retrieval-Augmented Generation document search using PostgreSQL vector embeddings.",
    tags: ["OpenAI API", "LangChain", "SSE", "PostgreSQL", "pgvector"],
  },
  {
    title: "Web apps and Chrome extension",
    company: "Ova Innovation Labs",
    visual: {
      kind: "steps",
      steps: [
        {
          icon: "split",
          title: "Code splitting",
          detail: "Load only the code a page needs",
        },
        {
          icon: "lazy",
          title: "Lazy loading",
          detail: "Fetch the rest when it is used",
        },
        {
          icon: "memo",
          title: "Memoization",
          detail: "Skip repeated rendering work",
        },
      ],
    },
    description:
      "Next.js and React.js applications and a monorepo-based Chrome extension, with performance improved by 20% through code splitting, lazy loading and memoization.",
    tags: [
      "Next.js",
      "TypeScript",
      "Zustand",
      "TanStack Query",
      "Material UI",
      "Tailwind CSS",
      "Storybook",
    ],
  },
  {
    title: "WordPress to Next.js migration",
    company: "PurpleTalk",
    visual: {
      kind: "bars",
      caption: "Page load time",
      bars: [
        { logo: "WordPress", label: "Before, on WordPress", percent: 100 },
        {
          logo: "Next.js",
          label: "After, on Next.js: 90% less",
          percent: 10,
          highlight: true,
        },
      ],
    },
    description:
      "Moved a WordPress website to Next.js with a redesigned UI, using Server-Side Rendering, Static Site Generation and dynamic routing, which also improved SEO rankings.",
    tags: ["WordPress", "Next.js", "SSR", "SSG", "SEO"],
  },
  {
    title: "Product analytics dashboards",
    company: "PurpleTalk",
    visual: {
      kind: "steps",
      steps: [
        {
          icon: "users",
          title: "10,000+ users",
          detail: "Usage and engagement tracked",
        },
        {
          icon: "chart",
          title: "Analytics dashboards",
          detail: "Trends in one place",
        },
        {
          icon: "growth",
          title: "Product decisions",
          detail: "Backed by data",
        },
      ],
    },
    description:
      "Dashboards tracking usage and engagement, supporting data-driven product decisions.",
    tags: ["Dashboards", "Analytics"],
  },
];

export const experience = [
  {
    role: "Senior Product Development Engineer (Full Stack)",
    company: "Ova Innovation Labs Pvt Ltd",
    location: "Hyderabad",
    period: "June 2024 – Present",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Apache Kafka",
      "Docker",
      "Kubernetes",
      "AWS",
      "OpenAI API",
      "LangChain",
    ],
    points: [
      "Introduced AI-assisted engineering with Claude Code, Cursor and Codex, creating context files, coding rules and documentation that increased delivery speed by 30%.",
      "Built Generative AI features with the OpenAI API and LangChain, including SSE streaming, multi-agent workflows and RAG document search.",
      "Designed Node.js and Express.js microservices backed by MongoDB, using Kafka for service-to-service communication, with APIs secured by JWT, OAuth 2.0 and Role-Based Access Control.",
      "Containerized applications with Docker and deployed them to AWS with Kubernetes and Amazon S3, automating CI/CD with GitHub Actions and cutting team workflow time by 30%.",
      "Integrated Twilio SMS/MMS broadcasts, improving delivery efficiency by 30%, and Firebase Cloud Messaging push notifications.",
    ],
  },
  {
    role: "Associate Analyst Software",
    company: "PurpleTalk India Pvt Ltd",
    location: "Hyderabad",
    period: "Oct 2021 – June 2024",
    stack: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "Jest",
      "Vitest",
      "Agora SDK",
    ],
    points: [
      "Migrated a WordPress website to Next.js with SSR, SSG and dynamic routing, cutting page load time by 90%.",
      "Developed RESTful APIs using Node.js and Express.js with MongoDB, with JWT and OAuth 2.0 authentication, and login tokens stored in Redis and revoked on role changes.",
      "Designed the data layer in Next.js using Prisma ORM with PostgreSQL.",
      "Built 30+ reusable UI components with Jest and Vitest unit tests at 80%+ coverage, reducing duplicate code.",
      "Integrated the Agora SDK for real-time video streaming, recording and interactive communication.",
    ],
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    group: "Frontend",
    items: [
      "React.js",
      "Next.js",
      "React Native",
      "Redux",
      "Zustand",
      "TanStack Query",
      "Storybook",
    ],
  },
  {
    group: "UI and styling",
    items: [
      "Tailwind CSS",
      "Material UI",
      "Radix UI",
      "shadcn/ui",
      "Bootstrap",
      "Responsive Design",
      "SEO",
    ],
  },
  {
    group: "Backend and APIs",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "Zod",
      "Webhooks",
      "Swagger/OpenAPI",
    ],
  },
  {
    group: "System design and messaging",
    items: ["System Design", "Microservices", "Apache Kafka", "Redis"],
  },
  {
    group: "Real-time",
    items: [
      "Server-Sent Events",
      "Socket.IO",
      "Firebase Cloud Messaging",
      "Twilio",
      "Agora SDK",
    ],
  },
  {
    group: "Databases, cloud and DevOps",
    items: [
      "MongoDB",
      "PostgreSQL",
      "Firebase",
      "AWS",
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Git",
      "GitHub",
      "GitLab",
    ],
  },
  {
    group: "AI and LLM",
    items: [
      "OpenAI API",
      "LangChain",
      "Generative AI",
      "RAG",
      "AI Agents",
      "Claude Code",
      "ChatGPT Codex",
      "Cursor",
    ],
  },
  {
    group: "Testing and process",
    items: ["Jest", "Vitest", "React Testing Library", "Agile"],
  },
];

export const achievements = [
  {
    title: "SPARK award, Employee of the Month",
    detail:
      "PurpleTalk, August 2022, for exceptional performance and delivery.",
  },
  {
    title: "100% sprint commitment adherence",
    detail:
      "Delivered production releases across products while leading cross-functional Agile teams.",
  },
];

export const education = {
  degree: "B.Tech in Electronics and Communication Engineering",
  school: "QIS Institute of Technology",
  period: "June 2016 – Nov 2020",
};
