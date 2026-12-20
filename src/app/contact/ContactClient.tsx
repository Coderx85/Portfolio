"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Building2,
  Check,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { config } from "@/constants/config";
import CaseStudyShowcase from "@/components/CaseStudyShowcase";
import styles from "./ContactClient.module.css";

type FormState = {
  name: string;
  email: string;
  company: string;
  phone: string;
  role: string;
  message: string;
};

const initialForm: FormState = {
  name: "",
  email: "",
  company: "",
  phone: "",
  role: "",
  message: "",
};

type ContactRoute = {
  label: string;
  value: string;
  href?: string;
  icon: typeof Mail;
};

const contactRoutes: ContactRoute[] = [
  {
    label: "Email",
    value: "work.xxxxxxx@gmail.com",
    href: `mailto:${config.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: "+91-707-xxx-xxxx",
    href: `tel:+91${config.phone}`,
    icon: Phone,
  },
  {
    label: "Based in",
    value: "New Delhi, India",
    icon: MapPin,
  },
] as const;

const roles = [
  "Software Development Engineer",
  "Backend Developer",
  "Full-stack Developer",
  "Other opportunity",
];

export default function ContactPage() {
  const [formData, setFormData] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );

  const updateField = (field: keyof FormState, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Unable to send");
      setStatus("success");
      setFormData(initialForm);
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.heroMeta}>
            <span>OPEN CHANNEL</span>
            <span>NEW DELHI / IST</span>
          </div>
          <h1>Let&apos;s make the next system clearer.</h1>
          <p>
            Have a product, platform, or engineering role in mind? Send the
            context. I&apos;ll come back with a considered answer.
          </p>
          <div className={styles.directRoutes}>
            {contactRoutes.map((route) => {
              const Icon = route.icon;
              const content = (
                <>
                  <Icon aria-hidden="true" />
                  <span>
                    <small>{route.label}</small>
                    <strong>{route.value}</strong>
                  </span>
                  {route.href && <ArrowUpRight aria-hidden="true" />}
                </>
              );

              return route.href ? (
                <a key={route.label} href={route.href}>
                  {content}
                </a>
              ) : (
                <div key={route.label}>{content}</div>
              );
            })}
          </div>
        </div>

        <aside className={styles.heroAside}>
          <p className={styles.asideLead}>A useful first message includes:</p>
          <ol>
            <li><span>01</span>What you are building</li>
            <li><span>02</span>Where the system is stuck</li>
            <li><span>03</span>What a good outcome looks like</li>
          </ol>
          <p className={styles.asideNote}>
            No polished brief required. A rough outline is enough to start.
          </p>
        </aside>
      </section>

      <section className={styles.formSection} aria-labelledby="form-heading">
        <div className={styles.formIntro}>
          <span className={styles.sectionLabel}>Start here</span>
          <h2 id="form-heading">Tell me what needs to move forward.</h2>
          <p>
            Share enough detail to make the first reply useful. Fields marked
            with <span aria-hidden="true">*</span> are required.
          </p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.formGrid}>
            <label>
              <span>Name <b aria-hidden="true">*</b></span>
              <input
                name="name"
                value={formData.name}
                onChange={(event) => updateField("name", event.target.value)}
                placeholder="Your name"
                autoComplete="name"
                required
              />
            </label>
            <label>
              <span>Email <b aria-hidden="true">*</b></span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder="you@company.com"
                autoComplete="email"
                required
              />
            </label>
            <label>
              <span>Company <b aria-hidden="true">*</b></span>
              <input
                name="company"
                value={formData.company}
                onChange={(event) => updateField("company", event.target.value)}
                placeholder="Company or organization"
                autoComplete="organization"
                required
              />
            </label>
            <label>
              <span>Phone <b aria-hidden="true">*</b></span>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder="A number I can reach"
                autoComplete="tel"
                required
              />
            </label>
          </div>

          <label>
            <span>Opportunity type <b aria-hidden="true">*</b></span>
            <select
              name="role"
              value={formData.role}
              onChange={(event) => updateField("role", event.target.value)}
              required
            >
              <option value="" disabled>Select an option</option>
              {roles.map((role) => <option key={role} value={role}>{role}</option>)}
            </select>
          </label>

          <label>
            <span>Context <b aria-hidden="true">*</b></span>
            <textarea
              name="message"
              value={formData.message}
              onChange={(event) => updateField("message", event.target.value)}
              placeholder="What are you building, what is difficult right now, and what would a good outcome look like?"
              rows={7}
              required
            />
          </label>

          <div className={styles.submitRow}>
            <button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send the brief"}
              {status === "sending" ? <span className={styles.spinner} aria-hidden="true" /> : <Send aria-hidden="true" />}
            </button>
            <p className={styles.status} aria-live="polite">
              {status === "success" && <><Check aria-hidden="true" /> Message sent. I&apos;ll get back to you soon.</>}
              {status === "error" && "Something went wrong. Try again or email me directly."}
              {status === "idle" && "I typically respond within 24–48 hours."}
            </p>
          </div>
        </form>
      </section>

      <CaseStudyShowcase compact />
    </main>
  );
}
