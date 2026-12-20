import type { Metadata } from "next";
import NewResume from "@/components/NewResume";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Review Priyanshu's engineering experience, verified outcomes, technical capabilities, education, and professional links.",
  alternates: {
    canonical: "https://coderx85.vercel.app/new-resume",
  },
  openGraph: {
    title: "Engineering Resume | Priyanshu",
    description:
      "An evidence-first resume covering full-stack engineering, applied AI, multi-tenant systems, DevOps, and production ownership.",
    url: "https://coderx85.vercel.app/new-resume",
    type: "profile",
  },
};

export default function NewResumePage() {
  return <NewResume />;
}
