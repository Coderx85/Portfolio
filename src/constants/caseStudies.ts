export type CaseStudy = {
  slug: string;
  name: string;
  url: string;
  strapline: string;
  summary: string;
  role: string;
  period: string;
  stack: string[];
  status: string;
  theme: {
    accent: string;
    accentAlt: string;
    accentSoft: string;
    glow: string;
    action: string;
    actionHover: string;
    actionInk: string;
    surface: string;
    ink: string;
    motif: "orbit" | "grid" | "weave";
    mark: string;
    logo?: {
      src: string;
      fit: "cover" | "contain";
      surface: string;
    };
  };
  highlights: { value: string; label: string; note?: string }[];
  sections: {
    id: string;
    title: string;
    intro?: string;
    items: { title: string; body: string; note?: string }[];
  }[];
  timeline: { date: string; title: string }[];
  takeaway: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "nutriyan",
    name: "Nutriyan",
    url: "https://nutriyan.com/",
    strapline: "Clinical nutrition software, built from first commit to production.",
    summary:
      "A clinical nutrition platform for dietitians and their clients. It became the proving ground for the architecture and delivery rules reused on later products.",
    role: "Founding / sole engineer",
    period: "Jul 2026 – present",
    stack: ["Turborepo", "Native Rust package", "Railway", "Telegram bot"],
    status: "Live · 6 clients as of Aug 31",
    theme: {
      accent: "#7cc24a",
      accentAlt: "#4aa875",
      accentSoft: "rgba(124, 194, 74, 0.12)",
      glow: "rgba(124, 194, 74, 0.28)",
      action: "#7CC24A",
      actionHover: "#91D75C",
      actionInk: "#111815",
      surface: "#111815",
      ink: "#edf5ef",
      motif: "orbit",
      mark: "N",
    },
    highlights: [
      { value: "−57.5%", label: "Lab-report extraction latency", note: "2.35× faster end-to-end · 38,611 ms → 16,423 ms" },
      { value: "0.3 days", label: "Median issue close time", note: "Previously 3.6 days" },
      { value: "16%", label: "Share of fix commits", note: "Previously 28%" },
      { value: "~360", label: "Deployments", note: "No reported failures" },
    ],
    sections: [
      {
        id: "decisions",
        title: "The decisions that shaped it",
        intro: "The product stayed intentionally small in operations and explicit at its boundaries.",
        items: [
          {
            title: "Modular monolith, not microservices",
            body: "One deployable with module boundaries. For one engineer, each additional service would add a deploy, an auth hop and another log stream without enough product benefit.",
          },
          {
            title: "Human-in-the-loop AI",
            body: "AI assists clinical work, but a dietitian reviews the result before a client sees it. Fully automated advice was rejected.",
          },
          {
            title: "Railway, not GKE and Argo CD",
            body: "A Kubernetes control plane cost more operational attention than the product justified at this size. The simpler platform decision held.",
          },
        ],
      },
      {
        id: "results",
        title: "Measured changes",
        intro: "Performance work was tied to observed bottlenecks rather than infrastructure theatre.",
        items: [
          {
            title: "The hot path moved to Rust",
            body: "A native Rust package powering a whole-PDF Gemini pipeline cut lab-report extraction latency by 57.5%, from 38,611 ms to 16,423 ms in production, making end-to-end processing 2.35× faster.",
            note: "Measured",
          },
          {
            title: "Delivery became less corrective",
            body: "Median issue close time moved from 3.6 days to 0.3 days while the share of fix commits fell from 28% to 16%.",
            note: "Measured",
          },
          {
            title: "Feedback loops tightened",
            body: "Telegram polling moved from 60–120 seconds to 1–2 seconds. Warm Turborepo builds became 5–300× faster depending on the change.",
            note: "Self-reported",
          },
        ],
      },
      {
        id: "failures",
        title: "What failed and what changed",
        items: [
          {
            title: "A condition module became a 7,100-line rewrite",
            body: "Three pull requests grew past a safe review boundary. The resulting rule: plan rewrites first and keep one boundary per pull request.",
          },
          {
            title: "The logging stack arrived before the question",
            body: "Loki was added and then removed. Observability now starts with a concrete production question, not a default stack.",
          },
          {
            title: "The board and repository disagreed",
            body: "Tasks were marked done while their changes were absent from the codebase. Done now means merged to main and checked in the repository.",
          },
        ],
      },
    ],
    timeline: [
      { date: "Jul 23", title: "First commit" },
      { date: "Aug 19", title: "Auth and lab reports" },
      { date: "Aug 31", title: "Recipes, plan export, six clients" },
      { date: "Oct", title: "Modular monolith and ADRs" },
      { date: "Nov 17", title: "Condition rewrite" },
      { date: "Dec 16", title: "Rust extractor; remain on Railway" },
    ],
    takeaway:
      "Nutriyan established a bias toward explicit boundaries, evidence-led optimization and infrastructure proportional to the product.",
  },
  {
    slug: "fuzen",
    name: "FuZEN",
    url: "https://fuzens.com/",
    strapline: "An intelligence platform where structured systems turn into sustained value.",
    summary:
      "FuZEN reused the delivery foundation established in Nutriyan while choosing a layered API architecture that better matched its own product shape.",
    role: "Product engineer",
    period: "Follow-on product",
    stack: ["Turborepo", "pnpm", "Drizzle", "Zod", "Railway"],
    status: "Architecture documented",
    theme: {
      accent: "#5fd6c8",
      accentAlt: "#c2963c",
      accentSoft: "rgba(95, 214, 200, 0.13)",
      glow: "rgba(95, 214, 200, 0.24)",
      action: "#C2963C",
      actionHover: "#9A7526",
      actionInk: "#FFFFFF",
      surface: "#F3EAD6",
      ink: "#0c1526",
      motif: "grid",
      mark: "FZ",
      logo: {
        src: "/images/case-studies/fuzen-mark.jpg",
        fit: "cover",
        surface: "#FBF5E7",
      },
    },
    highlights: [
      { value: "1", label: "Shared monorepo foundation" },
      { value: "2", label: "Runtime validation layers", note: "Drizzle + Zod" },
      { value: "1", label: "Deployment platform", note: "Railway" },
    ],
    sections: [
      {
        id: "foundation",
        title: "What was deliberately reused",
        intro: "Reuse meant carrying proven operating rules, not cloning the previous product.",
        items: [
          {
            title: "The monorepo and package workflow",
            body: "The Turborepo and pnpm foundation kept local development, shared packages and build behavior consistent between products.",
          },
          {
            title: "Schema and input boundaries",
            body: "Drizzle and Zod kept database shape and runtime validation visible close to the application boundary.",
          },
          {
            title: "The deployment path",
            body: "Railway remained the proportional operational choice instead of introducing a larger platform surface.",
          },
        ],
      },
      {
        id: "difference",
        title: "Where FuZEN diverged",
        items: [
          {
            title: "A layered API, not feature modules",
            body: "FuZEN's API is layered rather than organized around the feature-module structure used by Nutriyan. The shared rule is clear boundaries; the shape of those boundaries stays product-specific.",
          },
          {
            title: "Agent workflow as project infrastructure",
            body: "The wt and herdr operating rules travelled with the codebase so parallel work retained a consistent handoff and review model.",
          },
        ],
      },
    ],
    timeline: [
      { date: "Foundation", title: "Turborepo and pnpm reused" },
      { date: "Data", title: "Drizzle and Zod boundaries" },
      { date: "API", title: "Layered architecture selected" },
      { date: "Delivery", title: "Railway deployment retained" },
    ],
    takeaway:
      "FuZEN showed that durable engineering principles can be reused without forcing every product into the same internal architecture.",
  },
  {
    slug: "planet-matlabs",
    name: "Planet Material Labs",
    url: "https://planetmatlabs.com/",
    strapline: "A frontend-only build that kept the workflow and discarded the backend weight.",
    summary:
      "Planet Material Labs reused the project operating system—agent rules, triage and delivery discipline—while switching to a deliberately lean frontend and hosting stack.",
    role: "Frontend / platform engineer",
    period: "Follow-on product",
    stack: ["Next.js", "Biome", "Firebase Hosting", "wt + herdr"],
    status: "Frontend-only architecture",
    theme: {
      accent: "#ddff55",
      accentAlt: "#11425d",
      accentSoft: "rgba(221, 255, 85, 0.13)",
      glow: "rgba(221, 255, 85, 0.25)",
      action: "#DDFF55",
      actionHover: "#FFFFFF",
      actionInk: "#002233",
      surface: "#F8FBF7",
      ink: "#0b1b22",
      motif: "weave",
      mark: "PM",
      logo: {
        src: "/images/case-studies/planet-material-labs-knot.webp",
        fit: "contain",
        surface: "#002233",
      },
    },
    highlights: [
      { value: "0", label: "Backend services required" },
      { value: "1", label: "Frontend application", note: "Next.js" },
      { value: "1", label: "Hosting target", note: "Firebase" },
    ],
    sections: [
      {
        id: "scope",
        title: "The architecture followed the scope",
        intro: "This product did not inherit infrastructure simply because earlier products needed it.",
        items: [
          {
            title: "Frontend-only by design",
            body: "Next.js supplied the product surface without adding backend services that the current scope did not require.",
          },
          {
            title: "A smaller toolchain",
            body: "Biome handled code quality while Firebase Hosting provided a direct deployment target for the frontend application.",
          },
        ],
      },
      {
        id: "workflow",
        title: "The workflow remained consistent",
        items: [
          {
            title: "Agent rules carried forward",
            body: "The wt and herdr rules were reused so branches, handoffs and parallel agent work followed the same operating model.",
          },
          {
            title: "Triage stayed part of engineering",
            body: "Triage documentation travelled with the project, preserving the decision process even though the runtime architecture became much smaller.",
          },
        ],
      },
    ],
    timeline: [
      { date: "Scope", title: "Frontend-only boundary set" },
      { date: "Build", title: "Next.js application" },
      { date: "Quality", title: "Biome toolchain" },
      { date: "Ship", title: "Firebase Hosting" },
    ],
    takeaway:
      "Planet Material Labs is the counterexample that keeps the system honest: reuse the process that helps, but do not reuse infrastructure without a product need.",
  },
];

export const getCaseStudy = (slug: string) =>
  caseStudies.find((study) => study.slug === slug);
