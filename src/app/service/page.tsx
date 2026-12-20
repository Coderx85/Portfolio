import type { Metadata } from "next";
import NewServices from "@/components/NewServices";

export const metadata: Metadata = {
  title: "Engineering Services | Priyanshu",
  description:
    "Full-stack and DevOps engineering across product interfaces, backend systems, cloud reliability, and applied AI.",
  alternates: {
    canonical: "https://coderx85.vercel.app/service",
  },
  openGraph: {
    title: "Engineering Services — Priyanshu",
    description:
      "Product engineering from interface to infrastructure, grounded in verified production experience.",
    url: "https://coderx85.vercel.app/service",
    type: "website",
  },
};

const ServicesPage = () => {
  return (
    <NewServices />
  );
};

export default ServicesPage;
