"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  ArrowUp,
  BriefcaseBusiness,
  FileText,
  FolderKanban,
  House,
  Mail,
  MapPin,
  Phone,
  Wrench,
} from "lucide-react";
import { navLinks, SocialLink } from "@/constants";
import { config } from "@/lib/config";
import styles from "./Footer.module.css";

const routeIcons = {
  "/": House,
  "/resume": FileText,
  "/experience": BriefcaseBusiness,
  "/work": FolderKanban,
  "/service": Wrench,
  "/contact": Mail,
} as const;

const Footer = () => {
  const year = new Date().getFullYear();
  const publicEmail = "work.xxxxxxx@gmail.com";
  const publicPhone = "+91-707-xxx-xxxx";

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div>
            <p className={styles.kicker}>Open channel</p>
            <h2>Have a system that needs a clearer next step?</h2>
          </div>
          <Link href="/contact" className={styles.cta}>
            Start a conversation <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.rule} />

        <div className={styles.grid}>
          <div>
            <p className={styles.label}>Navigate</p>
            <nav className={styles.links} aria-label="Footer navigation">
              {navLinks.map((link) => {
                const Icon = routeIcons[link.href as keyof typeof routeIcons];
                return (
                  <Link key={link.href} href={link.href}>
                    <Icon aria-hidden="true" />
                    {link.title}
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                );
              })}
            </nav>
          </div>

          <div>
            <p className={styles.label}>Direct</p>
            <div className={styles.direct}>
              <a href={`mailto:${config.email}`}><Mail aria-hidden="true" />{publicEmail}</a>
              <a href={`tel:+91${config.phone}`}><Phone aria-hidden="true" />{publicPhone}</a>
              <span><MapPin aria-hidden="true" />{config.location}</span>
            </div>
          </div>

          <div>
            <p className={styles.label}>Elsewhere</p>
            <div className={styles.links}>
              {SocialLink.filter((link) => link.name !== "Email").map((link) => (
                <a key={link.name} href={link.url} target="_blank" rel="noreferrer">
                  <link.icon aria-hidden="true" />
                  {link.name}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© {year} {config.name}</span>
          <span>Built with intention.</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top <ArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
