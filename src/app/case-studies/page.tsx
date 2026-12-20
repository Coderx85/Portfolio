import CaseStudyShowcase from "@/components/CaseStudyShowcase";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Engineering Case Studies",
  description: "Product engineering case studies covering architecture, delivery, measured changes and lessons carried into later builds.",
};

export default function CaseStudiesPage() {
  return (
    <main>
      <CaseStudyShowcase />
    </main>
  );
}
