import type { Metadata } from "next";
import NewWork from "@/components/NewWork";

export const metadata: Metadata = {
  title: "Coderx85 | Full-Stack Projects",
  description:
    "Full-stack projects by Priyanshu across cloud storage, applied AI, collaboration, and developer tools. Built with Next.js, Node.js, TypeScript, and PostgreSQL.",
  alternates: {
    canonical: "https://coderx85.vercel.app/work",
  },
  openGraph: {
    title: "Coderx85 | Full-Stack Projects by Priyanshu",
    description:
      "Full-stack projects showing product engineering from interface to infrastructure, with live demos and source code.",
    url: "https://coderx85.vercel.app/work",
    type: "website",
  },
};

export default function NewWorkPage() {
  return <NewWork />;
}
