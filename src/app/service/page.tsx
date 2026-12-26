import type { Metadata } from "next";
import NewServices from "@/components/NewServices";

export const metadata: Metadata = {
  title: "Coderx85 | Full-Stack & DevOps Services",
  description:
    "Full-stack and DevOps engineering services by Priyanshu: product interfaces, backend systems, cloud reliability, and applied AI integrations.",
  alternates: {
    canonical: "https://coderx85.vercel.app/service",
  },
  openGraph: {
    title: "Coderx85 | Engineering Services by Priyanshu",
    description:
      "Product engineering from interface to infrastructure: frontend, backend, DevOps, and applied AI.",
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
