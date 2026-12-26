import type { Metadata } from "next";
import NewHome from "@/components/NewHome";

export const metadata: Metadata = {
  title:
    "Coderx85 | Priyanshu — Software Development Engineer",
  description:
    "Coderx85 is Priyanshu, a Software Development Engineer and Founding Engineer building production SaaS with React, Next.js, Node.js, PostgreSQL, Docker, and Kubernetes.",
  alternates: {
    canonical: "https://coderx85.vercel.app",
  },
  openGraph: {
    title:
      "Coderx85 | Priyanshu — Software Development Engineer",
    description:
      "Coderx85 is Priyanshu, a Software Development Engineer and Founding Engineer building production SaaS from interface to infrastructure.",
    url: "https://coderx85.vercel.app",
    type: "profile",
  },
};

export default function HomePage() {
  return <NewHome />;
}
