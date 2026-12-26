import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import DottedLogo from "./DottedLogo";
import RevealSection from "./RevealSection";
import CaseStudyShowcase from "./CaseStudyShowcase";
import styles from "./NewHome.module.css";

// Section order mirrors the current home composition:
// Hero -> About -> Selected Engineering Work -> Philosophy ->
// Experience + Capabilities -> Personal Projects -> Achievements.
const sectionLinks = [
  ["about", "About"],
  ["work", "Work"],
  ["philosophy", "Philosophy"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["achievements", "Numbers"],
] as const;

const principles = [
  {
    num: "1",
    title: "Understand before you build.",
    desc: "The first hour of deep problem understanding saves ten hours of wrong implementation.",
  },
  {
    num: "2",
    title: "Challenge the requirements.",
    desc: "Most constraints are negotiable. Question whether the problem itself is correctly stated.",
  },
  {
    num: "3",
    title: "Simplicity is a technical achievement.",
    desc: "The simplest solution that is correct on edge cases is the hardest to find and the most valuable.",
  },
  {
    num: "4",
    title: "Evidence over intuition.",
    desc: "Measure, then decide. Assumptions are hypotheses until verified.",
  },
  {
    num: "5",
    title: "Own the full stack of consequences.",
    desc: "A decision is not complete until its operational, security, and maintenance implications are considered.",
  },
] as const;

const experiencePreviews = [
  {
    title: "Founding Engineer",
    company: "Adleia Labs",
    period: "Jul 2026 to Present",
    teaser: "Building client-facing systems end-to-end, from architecture through production.",
  },
  {
    title: "Software Developer Engineer I (Intern)",
    company: "Websmiths",
    period: "Sep 2025 to Dec 2025",
    teaser: "Full-stack development across web platform features using Next.js and TypeScript.",
  },
  {
    title: "Core Open Source Contributor",
    company: "Tublian",
    period: "Aug 2024 to Aug 2025",
    teaser: "Built IDKit, an open-source developer toolkit with 1.5K+ downloads in its first three days.",
  },
] as const;

const capabilityAreas = [
  "Software Architecture",
  "Distributed Systems",
  "Platform Engineering",
  "Product Engineering",
  "Applied AI Engineering",
  "Systems Programming",
  "Security & Reliability",
] as const;

const projects = [
  {
    title: "Collaro",
    category: "Full Stack",
    description:
      "Developer-centric collaboration platform with real-time communication, live streaming, and structured meetings for remote teams.",
  },
  {
    title: "Bux",
    category: "Full Stack",
    description:
      "Storage management application for organizing files and storage units efficiently.",
  },
  {
    title: "SensAI",
    category: "Applied AI",
    description:
      "AI-powered cover letter generator and interview preparation platform leveraging modern web technologies.",
  },
] as const;

const verifiedStats = [
  { value: "40+", label: "features shipped in a 10-week production build" },
  { value: "100+", label: "enterprise organizations supported" },
  { value: "5k+", label: "users served by a multi-tenant platform" },
  { value: "24%", label: "reduction in production MTTR" },
] as const;

export default function NewHome() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.identity}>
          <p className={styles.availabilityLine}>
            <span className={styles.availabilityDot} aria-hidden="true" />
            Available for work
          </p>
          <h1>From architecture to production.</h1>
          <p className={styles.subline}>Software. Systems. Infrastructure.</p>
          <p className={styles.summary}>
            I&apos;m Priyanshu (Coderx85), a Software Development Engineer. I build
            software by understanding problems at their core: challenging
            assumptions, cutting complexity to its minimum, and engineering simple,
            secure solutions driven by business needs and technical evidence.
          </p>
          <p className={styles.currentLine}>
            Currently a Founding Engineer at{" "}
            <a href="https://adleia.com/#team" target="_blank" rel="noopener noreferrer">
              Adleia Labs
            </a>
            .
          </p>

          <div className={styles.heroActions}>
            <Link href="/work">
              Explore my work <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/resume" className={styles.secondaryAction}>
              <Download aria-hidden="true" /> View résumé
            </Link>
            <Link href="/contact" className={styles.secondaryAction}>
              <Mail aria-hidden="true" /> Contact me
            </Link>
          </div>

          <a href="#work" className={styles.continueLink}>
            Selected work below <ArrowDown aria-hidden="true" />
          </a>
        </div>
        <div className={styles.mascotWrap}>
          <DottedLogo />
        </div>
      </header>

      <div className={styles.body}>
        <aside className={styles.index}>
          <nav aria-label="Home sections">
            {sectionLinks.map(([id, label]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </nav>
          <p>Full-stack and DevOps engineer, from interface to infrastructure.</p>
        </aside>

        <main className={styles.content}>
          <section id="about" className={styles.section} aria-labelledby="about-heading">
            <div className={styles.sectionHeading}>
              <h2 id="about-heading">About Coderx85</h2>
              <p>Priyanshu, in brief.</p>
            </div>
            <div className={styles.aboutAnswers}>
              <div>
                <h3>Who is Coderx85?</h3>
                <p>
                  I&apos;m Priyanshu, a Software Development Engineer based in New Delhi,
                  India. I&apos;m currently a Founding Engineer at{" "}
                  <a href="https://adleia.com/#team" target="_blank" rel="noopener noreferrer">
                    Adleia Labs
                  </a>.
                </p>
              </div>
              <div>
                <h3>What do I build?</h3>
                <p>
                  I work across React and Next.js interfaces, Node.js and Fastify
                  backends, PostgreSQL, and Docker, Kubernetes, and AWS deployments.
                </p>
              </div>
              <div>
                <h3>Where can I see the work?</h3>
                <p>
                  Read my <Link href="/case-studies">engineering case studies</Link>,{" "}
                  <Link href="/work">projects</Link>, and{" "}
                  <Link href="/experience">experience</Link>. For opportunities,{" "}
                  <Link href="/contact">contact me</Link>.
                </p>
              </div>
            </div>
          </section>

          <RevealSection id="work" className={styles.caseStudySection} initClassName={styles.revealInit} visibleClassName={styles.revealVisible}>
            <CaseStudyShowcase compact />
          </RevealSection>

          <RevealSection id="philosophy" className={styles.section} initClassName={styles.revealInit} visibleClassName={styles.revealVisible}>
            <div className={styles.sectionHeading}>
              <h2>Think from first principles.</h2>
              <p>How I approach every build.</p>
            </div>
            <p className={styles.philosophyIntro}>
              I believe good software begins with understanding the problem, not
              selecting the technology.
            </p>
            <ol className={styles.principleList}>
              {principles.map((principle) => (
                <li key={principle.num}>
                  <span className={styles.principleNum}>{principle.num}</span>
                  <div>
                    <p className={styles.principleTitle}>{principle.title}</p>
                    <p className={styles.principleDesc}>{principle.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </RevealSection>

          <RevealSection id="experience" className={styles.section} initClassName={styles.revealInit} visibleClassName={styles.revealVisible}>
            <div className={styles.sectionHeading}>
              <h2>Experience &amp; Capabilities</h2>
              <p>Where I have worked, and what I build with.</p>
            </div>
            <div className={styles.expCapGrid}>
              <div>
                <h3 className={styles.expCapTitle}>Experience</h3>
                {experiencePreviews.map((role) => (
                  <div key={role.title} className={styles.miniRole}>
                    <p className={styles.miniRoleTitle}>{role.title}</p>
                    <p className={styles.miniRoleMeta}>
                      {role.company} · {role.period}
                    </p>
                    <p className={styles.miniRoleTeaser}>{role.teaser}</p>
                  </div>
                ))}
                <Link href="/experience" className={styles.sectionFootLink}>
                  View experience <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
              <div>
                <h3 className={styles.expCapTitle}>Capabilities</h3>
                <ul className={styles.capabilityList}>
                  {capabilityAreas.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
                <Link href="/resume" className={styles.sectionFootLink}>
                  Explore capabilities <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealSection>

          <RevealSection id="projects" className={styles.section} initClassName={styles.revealInit} visibleClassName={styles.revealVisible}>
            <div className={styles.sectionHeading}>
              <h2>Personal Projects</h2>
              <p>Things I built outside client work.</p>
            </div>
            <div className={styles.projectList}>
              {projects.map((project) => (
                <Link key={project.title} href="/work">
                  <span>
                    <span className={styles.projectTitle}>{project.title}</span>
                    <span className={styles.projectCategory}>{project.category}</span>
                  </span>
                  <span className={styles.projectDesc}>{project.description}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              ))}
            </div>
            <Link href="/work" className={styles.sectionFootLink}>
              All projects <ArrowUpRight aria-hidden="true" />
            </Link>
          </RevealSection>

          <RevealSection id="achievements" className={styles.section} initClassName={styles.revealInit} visibleClassName={styles.revealVisible}>
            <div className={styles.sectionHeading}>
              <h2>Engineering in numbers</h2>
              <p>Verified outcomes from production work.</p>
            </div>
            <div className={styles.statsGrid}>
              {verifiedStats.map((stat) => (
                <div key={stat.value} className={styles.statRow}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </div>
          </RevealSection>
        </main>
      </div>

      <footer className={styles.close}>
        <p>Start with the work, stay for the details.</p>
        <Link href="/work">Explore the work <ArrowUpRight aria-hidden="true" /></Link>
      </footer>
    </div>
  );
}
