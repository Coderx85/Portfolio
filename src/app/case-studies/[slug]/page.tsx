import CaseStudyPage from "@/components/CaseStudyPage";
import { caseStudies, getCaseStudy } from "@/constants/caseStudies";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const generateStaticParams = () =>
  caseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  const url = `https://coderx85.vercel.app/case-studies/${slug}`;
  return {
    title: `Coderx85 | ${study.name} Case Study`,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: {
      title: `Coderx85 | ${study.name} Case Study by Priyanshu`,
      description: study.summary,
      url,
      type: "article",
    },
  };
}

export default async function CaseStudyRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const index = caseStudies.findIndex((item) => item.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
  return <CaseStudyPage study={study} next={next} />;
}
