import type { Metadata } from "next";
import NewHome from "@/components/NewHome";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Software engineering portfolio covering architecture, distributed systems, platform engineering, and applied AI.",
  alternates: { canonical: "https://coderx85.vercel.app/" },
  robots: { index: false, follow: true },
};

export default function NewHomePage() {
  return <NewHome />;
}
