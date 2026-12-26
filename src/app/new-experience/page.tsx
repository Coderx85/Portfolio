import type { Metadata } from "next";
import NewExperience from "@/components/NewExperience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience across frontend engineering, open-source AI, multi-tenant SaaS, and product delivery.",
  alternates: { canonical: "https://coderx85.vercel.app/experience" },
  robots: { index: false, follow: true },
};

export default function NewExperiencePage() {
  return <NewExperience />;
}
