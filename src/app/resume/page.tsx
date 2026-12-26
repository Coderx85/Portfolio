import type { Metadata } from "next";
import NewResume from "@/components/NewResume";

export const metadata: Metadata = {
  title: "Coderx85 | Software Development Engineer Resume",
  description:
    "Resume of Priyanshu (Coderx85), Full Stack Developer and DevOps Engineer. Experience in React, Next.js, Node.js, PostgreSQL, Docker, Kubernetes, and AI-driven SaaS.",
  alternates: {
    canonical: "https://coderx85.vercel.app/resume",
  },
  openGraph: {
    title: "Coderx85 | Priyanshu’s Engineering Resume",
    description:
      "Evidence-first resume covering full-stack engineering, multi-tenant systems, DevOps, and production ownership.",
    url: "https://coderx85.vercel.app/resume",
    type: "profile",
  },
};

export default function NewResumePage() {
  return <NewResume />;
}
