import type { Metadata } from "next";
import NewExperience from "@/components/NewExperience";

export const metadata: Metadata = {
  title: "Coderx85 | Software Engineering Experience",
  description:
    "Priyanshu's software engineering experience across frontend development, open-source AI, multi-tenant SaaS, and product delivery. Founding Engineer at Adleia Labs.",
  alternates: {
    canonical: "https://coderx85.vercel.app/experience",
  },
  openGraph: {
    title: "Coderx85 | Engineering Experience of Priyanshu",
    description:
      "Professional experience across frontend engineering, open-source AI, multi-tenant SaaS, and production product delivery.",
    url: "https://coderx85.vercel.app/experience",
    type: "profile",
  },
};

export default function NewExperiencePage() {
  return <NewExperience />;
}
