import type { Metadata } from "next";
import NewWork from "@/components/NewWork";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Selected product worlds showing full-stack engineering from interface to infrastructure.",
  alternates: { canonical: "https://coderx85.vercel.app/work" },
  robots: { index: false, follow: true },
};

export default function NewWorkPage() {
  return <NewWork />;
}
