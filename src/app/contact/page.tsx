import type { Metadata } from "next";
import ContactPage from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact | Priyanshu",
  description:
    "Get in touch with Priyanshu about software engineering roles, product systems, backend platforms, and applied AI.",
  alternates: {
    canonical: "https://coderx85.vercel.app/contact",
  },
  openGraph: {
    title: "Contact Priyanshu — Software Engineer",
    description:
      "Discuss software engineering roles, product systems, backend platforms, and applied AI with Priyanshu.",
    url: "https://coderx85.vercel.app/contact",
    type: "website",
  },
};

export default function ContactPageWrapper() {
  return <ContactPage />;
}
