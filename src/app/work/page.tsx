import type { Metadata } from "next";
import NewWork from "@/components/NewWork";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore Priyanshu's full-stack projects across cloud storage, applied AI, collaboration, productivity, and creative tools.",
  alternates: {
    canonical: "https://coderx85.vercel.app/new-work",
  },
  openGraph: {
    title: "Selected Work | Priyanshu",
    description:
      "Seven product worlds showing Priyanshu's full-stack engineering work, technology choices, live applications, and source code.",
    url: "https://coderx85.vercel.app/new-work",
    type: "website",
  },
};

export default function NewWorkPage() {
  return <NewWork />;
}
