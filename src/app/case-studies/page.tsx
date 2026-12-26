import CaseStudyShowcase from "@/components/CaseStudyShowcase";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coderx85 | Engineering Case Studies",
  description:
    "Product engineering case studies by Priyanshu covering software architecture, delivery, measured outcomes, and lessons from real builds.",
  alternates: {
    canonical: "https://coderx85.vercel.app/case-studies",
  },
  openGraph: {
    title: "Coderx85 | Engineering Case Studies by Priyanshu",
    description:
      "Case studies on software architecture, product delivery, and measurable engineering outcomes.",
    url: "https://coderx85.vercel.app/case-studies",
    type: "website",
  },
};

export default function CaseStudiesPage() {
  return (
    <main>
      <CaseStudyShowcase />
    </main>
  );
}
