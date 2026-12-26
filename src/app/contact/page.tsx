import type { Metadata } from "next";
import ContactPage from "./ContactClient";

export const metadata: Metadata = {
  title: "Coderx85 | Contact Priyanshu",
  description:
    "Contact Priyanshu (Coderx85) about software engineering roles, full-stack product development, backend systems, and applied AI projects.",
  alternates: {
    canonical: "https://coderx85.vercel.app/contact",
  },
  openGraph: {
    title: "Coderx85 | Contact Priyanshu",
    description:
      "Get in touch about software engineering roles, product systems, backend platforms, and applied AI.",
    url: "https://coderx85.vercel.app/contact",
    type: "website",
  },
};

export default function ContactPageWrapper() {
  return <ContactPage />;
}
