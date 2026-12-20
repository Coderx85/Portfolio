import type { Metadata } from "next";
import NewExperience from "@/components/NewExperience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Explore Priyanshu's professional journey across frontend engineering, open-source AI, multi-tenant SaaS, and forward-deployed product development.",
  alternates: {
    canonical: "https://coderx85.vercel.app/new-experience",
  },
  openGraph: {
    title: "Professional Experience | Priyanshu",
    description:
      "A chronological view of Priyanshu's roles, engineering contributions, and technology stacks.",
    url: "https://coderx85.vercel.app/new-experience",
    type: "profile",
  },
};

export default function NewExperiencePage() {
  return <NewExperience />;
}
