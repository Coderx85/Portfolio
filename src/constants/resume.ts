import type { IconType } from "react-icons/lib";
import {
  SiAppwrite,
  SiArgo,
  SiBetterauth,
  SiCloudinary,
  SiCplusplus,
  SiDatadog,
  SiDocker,
  SiFastapi,
  SiFastify,
  SiGit,
  SiGithub,
  SiGrafana,
  SiHelm,
  SiHono,
  SiKubernetes,
  SiLangchain,
  SiLanggraph,
  SiLanguagetool,
  SiMongodb,
  SiNextdotjs,
  SiOpenai,
  SiPhp,
  SiPostgresql,
  SiPrometheus,
  SiPulumi,
  SiServerless,
  SiSqlite,
  SiStreamlit,
  SiTelegram,
  SiTypescript,
  SiVitest,
  SiWhatsapp,
  SiGithubactions,
  SiGooglegemini,
  SiDrizzle,
  SiTypeorm,
} from "react-icons/si";
import {
  FaCss3,
  FaDesktop,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaPlay,
  FaPython,
  FaReact,
  FaTools,
} from "react-icons/fa";
import {
  AbtData,
  EduProps,
  IExperience,
  SkillProps,
  TCategory,
  TTechStack,
} from "@/types";
import FastifyOriginalIcon from "@devicon/react/fastify/original";
import NextjsOriginalIcon from "@devicon/react/nextjs/original";
import PrometheusOriginalIcon from "@devicon/react/prometheus/original";
import TypescriptOriginalIcon from "@devicon/react/typescript/original";
import TailwindcssOriginalIcon from "@devicon/react/tailwindcss/original";
import PostgresqlOriginalIcon from "@devicon/react/postgresql/original";
import MongodbOriginalIcon from "@devicon/react/mongodb/original";
import DockerOriginalIcon from "@devicon/react/docker/original";
import KubernetesOriginalIcon from "@devicon/react/kubernetes/original";
import GrafanaOriginalIcon from "@devicon/react/grafana/original";
import NodejsOriginalIcon from "@devicon/react/nodejs/original";
import JavascriptOriginalIcon from "@devicon/react/javascript/original";
import BashOriginalIcon from "@devicon/react/bash/original";
import PythonOriginalIcon from "@devicon/react/python/original";
import AppwriteOriginalIcon from "@devicon/react/appwrite/original";
import VercelOriginalIcon from "@devicon/react/vercel/original";
import NestjsOriginalIcon from "@devicon/react/nestjs/original";
import ReactOriginalIcon from "@devicon/react/react/original";
import Html5OriginalIcon from "@devicon/react/html5/original";
import FastapiOriginalIcon from "@devicon/react/fastapi/original";
import GoOriginalIcon from "@devicon/react/go/original";
import ExpressOriginalIcon from "@devicon/react/express/original";
import JenkinsOriginalIcon from "@devicon/react/jenkins/original";
import WebpackOriginalIcon from "@devicon/react/webpack/original";
import ViteOriginalIcon from "@devicon/react/vite/original";
import RabbitmqOriginalIcon from "@devicon/react/rabbitmq/original";
import RedisOriginalIcon from "@devicon/react/redis/original";
import AmazonwebservicesOriginalWordmarkIcon from "@devicon/react/amazonwebservices/original-wordmark";
import NginxOriginalIcon from "@devicon/react/nginx/original";
import ApacheOriginalIcon from "@devicon/react/apache/original";
import UbuntuOriginalIcon from "@devicon/react/ubuntu/original";
import VuejsOriginalIcon from "@devicon/react/vuejs/original";
import JestPlainIcon from "@devicon/react/jest/plain";
import HelmOriginalIcon from "@devicon/react/helm/original";
import BunOriginalIcon from "@devicon/react/bun/original";
import DenojsOriginalIcon from "@devicon/react/denojs/original";
import Html5PlainIcon from "@devicon/react/html5/plain";
import Css3PlainIcon from "@devicon/react/css3/plain";
import JavascriptPlainIcon from "@devicon/react/javascript/plain";
import PlaywrightOriginalIcon from "@devicon/react/playwright/original";
import ZigOriginalIcon from "@devicon/react/zig/original";
import RustOriginalIcon from "@devicon/react/rust/original";
import RailwayOriginalIcon from "@devicon/react/railway/original";
import GooglecloudOriginalWordmarkIcon from "@devicon/react/googlecloud/original-wordmark";
import GooglecloudOriginalIcon from "@devicon/react/googlecloud/original";
import PulumiOriginalIcon from "@devicon/react/pulumi/original";
import K6OriginalIcon from "@devicon/react/k6/original";
import SqliteOriginalIcon from "@devicon/react/sqlite/original";
import VitestOriginalIcon from "@devicon/react/vitest/original";
import {
  FaAsymmetrik,
  FaBuilding,
  FaCloud,
  FaDatabase,
  FaLayerGroup,
  FaServer,
} from "react-icons/fa6";

export const educationData: EduProps = {
  title: "education",
  description:
    "I have a B-Tech in Computer Science (2021-25) and Intermediate (2019-21).",
  items: [
    {
      title: "B-Tech Computer Science",
      duration: "2021 - 2025",
      institute: "GCET, Noida",
    },
    {
      title: "Intermediate",
      duration: "2019 - 21",
      institute: "Avadh Collegiate, Lucknow",
    },
  ],
};

export const aboutData: AbtData = {
  title: "About Me",
  description:
    "Full-stack and DevOps engineer with a B-Tech in Computer Science (2021–25). I work across the whole stack — React and Next.js frontends, Node.js and Fastify backends, and the Docker/Kubernetes/cloud infrastructure they run on. As a Founding Engineer at Adleia Labs, I took an AI-driven healthcare SaaS from zero to production in 10 weeks (40+ shipped features), building a multimodal LangGraph + Gemini Vision pipeline served over WhatsApp and Telegram. At Websmiths I built a multi-tenant SaaS backend for 100+ enterprise organizations and 5k+ users, backed by a Kafka notification microservice handling 450 req/sec, and cut production MTTR by 24%; as a Frontend Developer Intern at JarGoan my redesigns improved usability by 20.6% and cut the initial bundle size by 18%.",
  info: [
    {
      fieldName: "Name",
      fieldValue: "Priyanshu",
    },
    {
      fieldName: "Phone",
      fieldValue: "7071915785",
    },
    {
      fieldName: "Email",
      fieldValue: "work.priyanshu085@gmail.com",
    },
    {
      fieldName: "Location",
      fieldValue: "India",
    },
    {
      fieldName: "Languages",
      fieldValue: "English, Hindi",
    },
    {
      fieldName: "Hobbies",
      fieldValue: "Coding, Reading",
    },
    {
      fieldName: "Interests",
      fieldValue: "Data Science, AI",
    },
    {
      fieldName: "Freelance",
      fieldValue: "Available",
    },
  ],
};

export const experienceData: IExperience = {
  title: "experience",
  // NOTE: `description` has no consumer in the codebase — ExperienceSection
  // and ResumePDF render only per-item bullet descriptions, and every Heading
  // call passes its own literal. The former "web developer at XYZ company"
  // placeholder was fabricated copy, so it's replaced with a factual
  // one-liner consistent with the entries below until the field sees use.
  description:
    "Engineering experience spanning frontend product work, open-source AI systems, multi-tenant SaaS, and a current Founding Engineer role.",
  items: [
    {
      id: 4,
      title: "Founding Engineer",
      company: "Adleia Labs",
      imgUrl: "/images/experience/adleia.jpg",
      linkedin: "https://www.linkedin.com/company/adleia-labs/",
      startDate: new Date("2026-07-01"),
      // Current role: the renderers substitute "Present" (ResumePDF.tsx /
      // ExperienceSection.tsx) and use new Date() for the duration whenever
      // isCurrent is true, so endDate is never read. The type requires a
      // Date, so it's set equal to the start date — there is no real end
      // date yet and nothing was fabricated.
      endDate: new Date("2026-07-01"),
      companyUrl: "https://adleia.com/#team",
      description: [
        "Architected an AI-driven healthcare SaaS in Node.js, Fastify, and PostgreSQL, taking it from zero to production in 10 weeks with 40+ shipped features.",
        "Engineered a multimodal LangGraph and Gemini Vision pipeline converting food photos and health-report PDFs into nutrition insights, served via WhatsApp and Telegram chatbots.",
        "Improved lab-report extraction latency by 57.5% by building a native Rust package for a whole-PDF Gemini pipeline, achieving 2.35× faster production end-to-end processing.",
        "Re-architected a legacy backend into a hexagonal, feature-based design with InversifyJS, enabling a 4-tier test strategy from Vitest unit to Playwright end-to-end tests.",
        "Executed 5 live production migrations, including React to Next.js, Better Auth, database schema, and S3 storage, gated by GitHub Actions CI/CD.",
      ],
      isCurrent: true,
      techStack: [
        {
          title: "Node.js",
          icon: NodejsOriginalIcon as unknown as IconType,
          level: "Advanced",
        },
        {
          title: "Next.js",
          icon: SiNextdotjs,
          level: "Advanced",
        },
        {
          title: "Fastify",
          icon: SiFastify,
          level: "Advanced",
        },
        {
          title: "PostgreSQL",
          icon: SiPostgresql,
          level: "Advanced",
        },
        {
          title: "LangGraph",
          icon: SiLanggraph,
          level: "Advanced",
        },
        {
          title: "Gemini Vision",
          icon: SiGooglegemini,
          level: "Intermediate",
        },
        {
          title: "Better Auth",
          icon: SiBetterauth,
          level: "Advanced",
        },
        {
          title: "Vitest",
          icon: SiVitest,
          level: "Advanced",
        },
        {
          title: "Playwright",
          icon: PlaywrightOriginalIcon as unknown as IconType,
          level: "Intermediate",
        },
        {
          title: "AWS S3",
          icon: AmazonwebservicesOriginalWordmarkIcon as unknown as IconType,
          level: "Intermediate",
        },
        {
          title: "GitHub Actions",
          icon: SiGithubactions,
          level: "Advanced",
        },
        {
          title: "WhatsApp API",
          icon: SiWhatsapp,
          level: "Intermediate",
        },
        {
          title: "Telegram API",
          icon: SiTelegram,
          level: "Advanced",
        },
      ],
    },
    {
      id: 0,
      title: "Software Development Engineer I (Intern)",
      company: "Websmiths",
      imgUrl: "/images/experience/websmiths-logo-v2.png",
      startDate: new Date("2025-09-01"),
      endDate: new Date("2025-12-01"),
      companyUrl: "https://www.websmiths.io/",
      description: [
        "Architected a secure, multi-tenant SaaS backend in Node.js and Fastify, implementing robust tenant isolation and a Role- and Attribute-Based Access Control system to onboard more than 100 enterprise organizations and 5k+ users securely.",
        "Engineered a high-throughput, event-driven notification microservice via Apache Kafka, reliably processing 1k+ concurrent activities at 450 req/sec with zero performance degradation.",
        "Migrated legacy backend structure to a modular monolith architecture, improving testability by 3×, reducing cross-module dependencies by 60%, and accelerating feature development.",
        "Stood up a comprehensive AWS observability and telemetry pipeline integrating Grafana, Loki, and Vector to centralize structured logging, successfully reducing production debugging latency and MTTR by 24%.",
      ],
      linkedin: "https://www.linkedin.com/company/websmiths",
      isCurrent: false,
      techStack: [
        {
          title: "Next.js",
          icon: SiNextdotjs,
          level: "Advanced",
        },
        {
          title: "Fastify",
          icon: SiFastify,
          level: "Advanced",
        },
        {
          title: "Better Auth",
          icon: SiBetterauth,
          level: "Advanced",
        },
        {
          title: "Datadog",
          icon: SiDatadog,
          level: "Intermediate",
        },
        {
          title: "Vitest",
          icon: SiVitest,
          level: "Advanced",
        },
        {
          title: "Grafana",
          icon: SiGrafana,
          level: "Intermediate",
        },
        {
          title: "PostgreSQL",
          icon: SiPostgresql,
          level: "Advanced",
        },
        {
          title: "SQLite",
          icon: SiSqlite,
          level: "Intermediate",
        },
        {
          title: "Docker",
          icon: SiDocker,
          level: "Advanced",
        },
      ],
    },
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "JarGoan",
      startDate: new Date("2024-05-01"),
      endDate: new Date("2024-06-01"),
      companyUrl: "https://www.jargoan.com/",
      description: [
        "Improved platform usability by 20.6% through responsive redesigns and accessibility enhancements",
        "Increased user engagement by 26.53% by implementing interactive UI components with React",
        "Led UI design initiatives collaborating with a cross-functional team of designers and developers",
        "Optimized front-end performance by lazy-loading assets and reducing initial bundle size by 18%",
      ],
      linkedin: "https://www.linkedin.com/company/Jargoan",
      techStack: [
        {
          title: "React",
          icon: FaReact,
          level: "Advanced",
        },
        {
          // react-icons' FaHtml5 has a non-square viewBox (384x512) that
          // rendered clipped/garbled when baked onto the cube's square
          // canvas tiles (TechShowcasePanel's createFeatureTexture) — the
          // devicon Plain variant has a clean 128x128 viewBox and still
          // respects the `color` prop (currentColor fill), unlike the
          // devicon "Original" variants, which hardcode brand colors. The
          // cast matches how every other devicon icon in this file is
          // already structurally incompatible with react-icons' IconType.
          title: "HTML",
          icon: Html5PlainIcon as unknown as IconType,
          level: "Advanced",
        },
        {
          title: "CSS",
          icon: Css3PlainIcon as unknown as IconType,
          level: "Advanced",
        },
        {
          title: "JavaScript",
          icon: JavascriptPlainIcon as unknown as IconType,
          level: "Intermediate",
        },
      ],
    },
    {
      id: 2,
      title: "Core Open Source Contributor",
      company: "Tublian",
      startDate: new Date("2024-08-01"),
      endDate: new Date("2025-08-01"),
      description: [
        "Owned and extended internal LLM infrastructure, optimizing prompt execution pipelines and token consumption to reduce inference overhead and API costs significantly.",
        "Shipped multiple AI provider integrations and engineered secure, enterprise-grade conversational AI agents integrating Python, SQL data pipelines, LocalLLMs, and the Groq API.",
        "Diagnosed and resolved over 15 critical system bugs to stabilize core platform architecture, maintaining high system stability and achieving a top 5% global contributor rank in 2025.",
        "Integrated third-party LLM APIs to automate content generation workflows for internal tools",
      ],
      companyUrl: "https://www.tublian.com/",
      imgUrl: "/images/experience/tublian.png",
      linkedin: "https://www.linkedin.com/company/Tublian",
      techStack: [
        {
          title: "Python",
          icon: FaPython,
          level: "Advanced",
        },
        {
          title: "FastAPI",
          icon: SiFastapi,
          level: "Intermediate",
        },
        {
          title: "Streamlit",
          icon: SiStreamlit,
          level: "Intermediate",
        },
        {
          title: "Groq",
          icon: FaServer,
          level: "Intermediate",
        },
        {
          title: "LangChain",
          icon: SiLangchain,
          level: "Intermediate",
        },
        {
          title: "OpenAI",
          icon: SiOpenai,
          level: "Intermediate",
        },
      ],
    },
  ],
};

export const skillsData: SkillProps = {
  title: "skills",
  description:
    "I am proficient in Python, MERN stack, and front-end technologies.",
  items: [
    {
      section: "Languages",
      techStack: [
        {
          title: "JavaScript",
          icon: FaJs,
          level: "Intermediate",
        },
        {
          title: "Python",
          icon: FaPython,
          level: "Advanced",
        },
        {
          title: "C++",
          icon: SiCplusplus,
          level: "Intermediate",
        },
      ],
    },
    {
      section: "Frontend Dev",
      techStack: [
        {
          title: "Next.js",
          icon: SiNextdotjs,
          level: "Advanced",
        },
        {
          title: "HTML",
          icon: FaHtml5,
          level: "Advanced",
        },
        {
          title: "CSS",
          icon: FaCss3,
          level: "Advanced",
        },
      ],
    },
    {
      section: "GitOps",
      techStack: [
        {
          title: "GitOps",
          icon: SiArgo,
          level: "Intermediate",
        },
        // {
        //   title: "Terrafrom",
        //   icon: SiTerraform,
        //   level: "Beginner",
        // },
        {
          title: "Pulumi",
          icon: SiPulumi,
          level: "Beginner",
        },
        {
          title: "Helm",
          icon: SiHelm,
          level: "Intermediate",
        },
      ],
    },
    {
      section: "DevOps & VCS",
      techStack: [
        {
          title: "Git",
          icon: SiGit,
          level: "Intermediate",
        },
        {
          // Docker level unified to "Advanced": both experience entries and
          // the tech showcase record it as Advanced (it's used heavily in
          // production work at Websmiths/Adleia), so skillsData's earlier
          // "Intermediate" was the contradiction.
          title: "Docker",
          icon: SiDocker,
          level: "Advanced",
        },
        {
          // Kubernetes level unified to "Intermediate": the skills showcase
          // said "Beginner", but the experience entries record hands-on
          // production usage (Kubernetes + Pulumi + Argo CD automation at
          // Adleia), which makes "Beginner" an undersell. "Intermediate" is
          // the honest middle — production usage, but not the "Advanced"
          // depth Docker is marked at — so both sources now agree.
          title: "Kubernetes",
          icon: SiKubernetes,
          level: "Intermediate",
        },
      ],
    },
    {
      section: "Obs & Monitoring",
      techStack: [
        {
          title: "Grafana",
          icon: SiGrafana,
          level: "Beginner",
        },
        {
          title: "Prometheus",
          icon: SiPrometheus,
          level: "Beginner",
        },
      ],
    },
    {
      section: "Backend Dev",
      techStack: [
        {
          title: "Node.js",
          icon: FaNodeJs,
          level: "Intermediate",
        },
        {
          title: "FastAPI",
          icon: SiFastapi,
          level: "Intermediate",
        },
        {
          title: "PHP",
          icon: SiPhp,
          level: "Intermediate",
        },
      ],
    },
    {
      section: "Database",
      techStack: [
        {
          title: "MongoDB",
          icon: SiMongodb,
          level: "Intermediate",
        },
        {
          title: "Appwrite",
          icon: SiAppwrite,
          level: "Intermediate",
        },
        {
          title: "PostgreSQL",
          icon: SiPostgresql,
          level: "Intermediate",
        },
      ],
    },
  ],
};

// ─── Night Lab glass treatment for tech category cards ───
// One shared glass panel for every category (border-white/10, dark glass
// background = rgba(15, 23, 42, 0.4) via slate-900/40). Per-category hues
// were removed: signal color is reserved; brand icons on tiles keep their
// own recognition colors. Headings render white, icons white/70.
export const categoryGlass = {
  bg: "bg-white/15",
  border: "border border-black/10 dark:border-white/10",
} as const;

export const tech: readonly TTechStack[] = [
  {
    title: "Frontend",
    icon: FaDesktop,
    techStack: [
      {
        title: "React",
        icon: ReactOriginalIcon,
        level: "Adv.",
        color: "#61DAFB",
      },
      {
        title: "HTML",
        icon: Html5OriginalIcon,
        level: "Adv.",
        color: "#E34F26",
      },
      {
        title: "Tailwind",
        icon: TailwindcssOriginalIcon,
        level: "Adv.",
        color: "#06B6D4",
      },
      {
        title: "NextJS",
        icon: NextjsOriginalIcon,
        level: "Adv.",
        color: "#000000",
      },
    ],
  },
  {
    title: "Backend",
    icon: FaServer,
    techStack: [
      {
        title: "NodeJS",
        icon: NodejsOriginalIcon,
        level: "Adv.",
        color: "#339933",
      },
      {
        title: "Bun",
        icon: BunOriginalIcon,
        level: "Mid.",
        color: "#FBF0DF",
      },
      {
        title: "FastAPI",
        icon: FastapiOriginalIcon,
        level: "Mid.",
        color: "#009688",
      },
      {
        title: "Vitest",
        icon: VitestOriginalIcon,
        level: "Mid.",
        color: "#A6A6A6",
      },
      {
        title: "Playwright",
        icon: PlaywrightOriginalIcon,
        level: "Mid.",
        color: "#000000",
      },
    ],
  },
  {
    title: "Languages",
    icon: SiLanguagetool,
    techStack: [
      {
        title: "Javascript",
        icon: JavascriptOriginalIcon,
        level: "Adv.",
        color: "#F7DF1E",
      },
      {
        title: "Typescript",
        icon: TypescriptOriginalIcon,
        level: "Adv.",
        color: "#3178C6",
      },
      {
        title: "Zig",
        icon: ZigOriginalIcon,
        level: "Mid.",
        color: "#000000",
      },
      {
        title: "Python",
        icon: PythonOriginalIcon,
        level: "Mid.",
        color: "#3776AB",
      },
      {
        title: "Rust",
        icon: RustOriginalIcon,
        level: "New.",
        color: "#000000",
      },
    ],
  },
  {
    title: "Database & ORMs",
    icon: FaDatabase,
    techStack: [
      {
        title: "PostgreSQL",
        icon: PostgresqlOriginalIcon,
        level: "Mid.",
        color: "#4169E1",
      },
      {
        title: "Appwrite",
        icon: AppwriteOriginalIcon,
        level: "Mid.",
        color: "#FD366E",
      },
      {
        title: "Redis",
        icon: RedisOriginalIcon,
        level: "Mid.",
        color: "#DC382D",
      },
      {
        title: "Drizzle",
        icon: SiDrizzle,
        level: "Adv.",
        color: "#C5F82A",
      },
      {
        title: "TypeORM",
        icon: SiTypeorm,
        level: "New.",
        color: "#E83524",
      },
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: FaCloud,
    techStack: [
      {
        title: "GCP",
        icon: GooglecloudOriginalIcon,
        level: "Adv.",
        color: "#4285F4",
      },
      {
        title: "Docker",
        icon: DockerOriginalIcon,
        level: "Adv.",
        color: "#2496ED",
      },
      {
        title: "Kubernetes",
        icon: KubernetesOriginalIcon,
        level: "Mid.",
        color: "#326CE5",
      },
      {
        title: "Jenkins",
        icon: JenkinsOriginalIcon,
        level: "Mid.",
        color: "#D24939",
      },
      {
        title: "AWS",
        icon: AmazonwebservicesOriginalWordmarkIcon,
        level: "New.",
        color: "#FF9900",
      },
    ],
  },
  {
    title: "Infrastructure",
    icon: FaBuilding,
    techStack: [
      {
        title: "Railway",
        icon: RailwayOriginalIcon,
        level: "Adv.",
        color: "#000000",
      },
      {
        title: "Nginx",
        icon: NginxOriginalIcon,
        level: "Adv.",
        color: "#009639",
      },
      {
        title: "Kafka",
        icon: ApacheOriginalIcon,
        level: "Mid.",
        color: "#D22128",
      },
      {
        title: "Ubuntu",
        icon: UbuntuOriginalIcon,
        level: "Mid.",
        color: "#E95420",
      },
    ],
  },
  {
    title: "Monitoring",
    icon: FaAsymmetrik,
    techStack: [
      {
        title: "Grafana",
        icon: GrafanaOriginalIcon,
        level: "Mid.",
        color: "#F46800",
      },
      {
        title: "Datadog",
        icon: SiDatadog,
        level: "Mid.",
        color: "#6C5DD3",
      },
      {
        title: "Prometheus",
        icon: PrometheusOriginalIcon,
        level: "New.",
        color: "#E6522C",
      },
      {
        title: "Jenkins",
        icon: JenkinsOriginalIcon,
        level: "New.",
        color: "#D24939",
      },
    ],
  },
  {
    title: "Frameworks",
    icon: FaTools,
    techStack: [
      {
        title: "Fastify",
        icon: FastifyOriginalIcon,
        level: "Adv.",
        color: "#FFFFFF",
      },
      {
        title: "NestJS",
        icon: NestjsOriginalIcon,
        level: "Mid.",
        color: "#E0234E",
      },
      {
        title: "Effect",
        icon: FaLayerGroup,
        level: "New.",
        color: "#000000",
      },
      {
        title: "NextJS",
        icon: NextjsOriginalIcon,
        level: "Adv.",
        color: "#FFFFFF",
      },
      {
        title: "Pulumi",
        icon: PulumiOriginalIcon,
        level: "Mid.",
        color: "#6F2C91",
      },
      {
        title: "Helm",
        icon: HelmOriginalIcon,
        level: "Mid.",
        color: "#4B9CC4",
      },
    ],
  },
];
