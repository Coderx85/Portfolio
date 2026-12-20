import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import GitHubStats from "@/app/_components/GitHubStats";
import RevealSection from "./RevealSection";
import {
  SocialLink,
  config,
  experienceData,
  tech,
} from "@/constants";
import { caseStudies } from "@/constants/caseStudies";
import { formatDate } from "@/lib/dayjs";
import styles from "./NewResume.module.css";

// Section order mirrors the original /resume web view exactly:
// Profile (+ social links) -> About Me -> GitHub Contributions ->
// Expertise -> Experience. Only the presentation changed.
const sectionLinks = [
  ["profile", "Profile"],
  ["about", "About Me"],
  ["github", "GitHub"],
  ["expertise", "Expertise"],
  ["experience", "Experience"],
] as const;

const aboutParagraphs = [
  "Full-stack and DevOps engineer with a B-Tech in Computer Science (2021-25). I work across the whole stack, from React and Next.js frontends to Node.js and Fastify backends and the Docker, Kubernetes, and cloud infrastructure they run on.",
  "As a Founding Engineer at Adleia Labs, I took an AI-driven healthcare SaaS from zero to production in 10 weeks (40+ shipped features), building a multimodal LangGraph and Gemini Vision pipeline served over WhatsApp and Telegram. At Websmiths I built a multi-tenant SaaS backend for 100+ enterprise organizations and 5k+ users, including a Kafka notification microservice handling 450 req/sec, and cut production MTTR by 24%.",
  "As a Frontend Developer Intern at JarGoan, my redesigns improved usability by 20.6% and cut the initial bundle size by 18%.",
] as const;

const getRange = (item: (typeof experienceData.items)[number]) =>
  `${formatDate(item.startDate)} to ${item.isCurrent ? "Present" : formatDate(item.endDate)}`;

export default function NewResume() {
  const experiences = [...experienceData.items].sort(
    (a, b) => b.startDate.getTime() - a.startDate.getTime(),
  );
  // Resume shows the current role in full; earlier roles are archived in
  // the box below and detailed on the experience page.
  const currentRole = experiences.find((item) => item.isCurrent) ?? experiences[0];
  const pastRoles = experiences.filter((item) => item.id !== currentRole.id);
  // Same three social links, in the same place, as the original Profile block.
  const publicLinks = SocialLink.filter(({ name }) =>
    ["Email", "LinkedIn", "Github"].includes(name),
  );
  // Expertise shows only the core stack. The full tool inventory lives in
  // the per-role stacks on the experience page, not on this resume.
  const coreTitles = [
    "React",
    "NextJS",
    "Tailwind",
    "TypeScript",
    "NodeJS",
    "Fastify",
    "PostgreSQL",
    "Docker",
    "Kubernetes",
    "AWS",
  ] as const;
  const allTechItems = tech.flatMap((category) => category.techStack);
  const coreStack = coreTitles
    .map((title) => allTechItems.find((item) => item.title === title))
    .filter((item): item is (typeof allTechItems)[number] => Boolean(item));

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.identity}>
          <p className={styles.name}>{config.name}</p>
          <h1>Full Stack Developer and DevOps Engineer.</h1>
          <p className={styles.summary}>{config.description}</p>

          <div className={styles.contactLine} aria-label="Contact details">
            <a href={`mailto:${config.email}`}>
              <Mail aria-hidden="true" /> {config.email}
            </a>
            <a href={`tel:${config.phone}`}>
              <Phone aria-hidden="true" /> {config.phone}
            </a>
            <span>
              <MapPin aria-hidden="true" /> {config.location}
            </span>
          </div>

          <div className={styles.heroActions}>
            <Link href="/resume">
              <Download aria-hidden="true" /> PDF and print view
            </Link>
            <Link href="/contact" className={styles.secondaryAction}>
              <Mail aria-hidden="true" /> Contact me
            </Link>
          </div>
        </div>

        <ul className={styles.profileList} aria-label="Profile highlights">
          {config.profile.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </header>

      <div className={styles.body}>
        <aside className={styles.index}>
          <nav aria-label="Resume sections">
            {sectionLinks.map(([id, label]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </nav>
          <p>Available for full-time software engineering opportunities.</p>
        </aside>

        <main className={styles.content}>
          <RevealSection id="profile" className={styles.section} initClassName={styles.revealInit} visibleClassName={styles.revealVisible}>
            <div className={styles.sectionHeading}>
              <h2>Profile</h2>
              <p>Direct links, in the same place as the original resume.</p>
            </div>
            <div className={styles.linkList}>
              {publicLinks.map((item) => {
                const Icon =
                  item.name === "Email" ? Mail : item.name === "LinkedIn" ? Linkedin : Github;
                return (
                  <a key={item.name} href={item.url} target={item.name === "Email" ? undefined : "_blank"} rel={item.name === "Email" ? undefined : "noreferrer"}>
                    <span className={styles.iconChip}>
                      <Icon aria-hidden="true" />
                    </span>
                    <span>{item.name}</span>
                    <span>{item.username}</span>
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                );
              })}
              <Link href="/new-work">
                <span className={styles.iconChip}>
                  <Briefcase aria-hidden="true" />
                </span>
                <span>Selected work</span>
                <span>Seven product worlds</span>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </RevealSection>

          <RevealSection id="about" className={styles.section} initClassName={styles.revealInit} visibleClassName={styles.revealVisible}>
            <div className={styles.sectionHeading}>
              <h2>About Me</h2>
              <p>Scope and verified outcomes, unchanged from the original.</p>
            </div>
            <div className={styles.aboutParas}>
              <p>{aboutParagraphs[0]}</p>
              <p>
                As a Founding Engineer at{" "}
                <a
                  href="https://adleia.com/#team"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.inlineLink}
                >
                  Adleia Labs
                </a>
                {", I took an AI-driven healthcare SaaS from zero to production in 10 weeks (40+ shipped features), building a multimodal LangGraph and Gemini Vision pipeline served over WhatsApp and Telegram. At Websmiths I built a multi-tenant SaaS backend for 100+ enterprise organizations and 5k+ users, including a Kafka notification microservice handling 450 req/sec, and cut production MTTR by 24%."}
              </p>
              <p>{aboutParagraphs[2]}</p>
            </div>
          </RevealSection>

          <RevealSection id="github" className={styles.section} initClassName={styles.revealInit} visibleClassName={styles.revealVisible}>
            <div className={styles.sectionHeading}>
              <h2>GitHub Contributions</h2>
              <p>Live contribution activity for the current year.</p>
            </div>
            <div className={styles.githubWidget}>
              <GitHubStats />
            </div>
          </RevealSection>

          <RevealSection id="expertise" className={styles.section} initClassName={styles.revealInit} visibleClassName={styles.revealVisible}>
            <div className={styles.sectionHeading}>
              <h2>Expertise</h2>
              <p>The core stack I build and ship with every day.</p>
            </div>
            <ul className={styles.coreStack}>
              {coreStack.map((item) => (
                <li key={item.title}>
                  <span
                    className={styles.techIcon}
                    aria-hidden="true"
                    style={{ "--tech-color": item.color } as CSSProperties}
                  >
                    <item.icon />
                  </span>
                  {item.title}
                </li>
              ))}
            </ul>
            <p className={styles.coreStackNote}>
              Role-by-role tool stacks are on the{" "}
              <Link href="/new-experience">experience page</Link>.
            </p>
          </RevealSection>

          <RevealSection id="experience" className={styles.section} initClassName={styles.revealInit} visibleClassName={styles.revealVisible}>
            <div className={styles.sectionHeading}>
              <h2>Experience</h2>
              <p>Current role in full. Earlier roles and case studies are archived below.</p>
            </div>

            <div className={styles.experienceList}>
              <article className={styles.experience}>
                <div className={styles.experienceMeta}>
                  <p>{getRange(currentRole)}</p>
                  <span>Current</span>
                </div>
                <div className={styles.experienceStory}>
                  <h3>{currentRole.title}</h3>
                  {currentRole.companyUrl ? (
                    <a href={currentRole.companyUrl} target="_blank" rel="noreferrer" className={styles.company}>
                      {currentRole.company} <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : (
                    <p className={styles.company}>{currentRole.company}</p>
                  )}
                  <ul>
                    {currentRole.description.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  {currentRole.techStack?.length ? (
                    <p className={styles.roleStack}>
                      {currentRole.techStack.map(({ title }) => title).join(" · ")}
                    </p>
                  ) : null}
                </div>
              </article>
            </div>

            <div className={styles.archiveBox}>
              <div className={styles.archiveCol}>
                <h3 className={styles.archiveTitle}>Earlier roles</h3>
                <ul className={styles.archiveList}>
                  {pastRoles.map((item) => (
                    <li key={item.id}>
                      <span>
                        <strong>{item.title}</strong> · {item.company}
                      </span>
                      <span className={styles.archiveDate}>{getRange(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.archiveCol}>
                <h3 className={styles.archiveTitle}>Case studies</h3>
                <ul className={styles.archiveList}>
                  {caseStudies.map((study) => (
                    <li key={study.slug}>
                      <Link href={`/case-studies/${study.slug}`} className={styles.archiveStudyLink}>
                        <span>{study.name}</span>
                        <ArrowUpRight aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <Link href="/new-experience" className={styles.archiveCta}>
                Full experience history <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </RevealSection>
        </main>
      </div>

      <footer className={styles.close}>
        <p>Need the conventional document?</p>
        <Link href="/resume">Open PDF and print tools <ArrowUpRight aria-hidden="true" /></Link>
      </footer>
    </div>
  );
}
