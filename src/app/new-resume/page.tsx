import type { Metadata } from "next";
import NewResume from "@/components/NewResume";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Engineering experience, verified outcomes, technical capabilities, and professional links.",
  alternates: { canonical: "https://coderx85.vercel.app/resume" },
  robots: { index: false, follow: true },
};

export default function NewResumePage() {
  return <NewResume />;
}
