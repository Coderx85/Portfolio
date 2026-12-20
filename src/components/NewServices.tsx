"use client";

import Link from "next/link";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import {
  Activity,
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Check,
  CloudCog,
  Code2,
  DatabaseZap,
  Hammer,
  Search,
} from "lucide-react";
import styles from "./NewServices.module.css";
import RevealSection from "./RevealSection";

const capabilities = [
  {
    number: "01",
    icon: DatabaseZap,
    title: "Product engineering",
    summary: "Interfaces and product flows that keep complex systems understandable.",
    scope: ["React and Next.js interfaces", "Responsive and accessible UI", "Product flows and API contracts"],
    proof: "JarGoan redesigns improved usability by 20.6% and reduced the initial bundle size by 18%.",
  },
  {
    number: "02",
    icon: CloudCog,
    title: "Backend and platform systems",
    summary: "Services, data models, and integrations designed to stay clear as the product grows.",
    scope: ["Node.js and Fastify services", "PostgreSQL data systems", "Multi-tenant architecture and Kafka"],
    proof: "Built a multi-tenant SaaS backend serving 100+ enterprise organizations and 5k+ users.",
  },
  {
    number: "03",
    icon: Activity,
    title: "Cloud, DevOps, and reliability",
    summary: "The deployment, migration, and observability work that makes software dependable in production.",
    scope: ["Docker and cloud deployments", "CI/CD and live migrations", "Monitoring, testing, and incident readiness"],
    proof: "Reduced production MTTR by 24%; a Kafka notification service handled 450 req/sec in its scoped workload.",
  },
  {
    number: "04",
    icon: BrainCircuit,
    title: "Applied AI and integrations",
    summary: "Useful AI features connected to real product workflows, not isolated demos.",
    scope: ["LangGraph and Gemini Vision pipelines", "LLM-backed product features", "WhatsApp and Telegram integrations"],
    proof: "Took an AI-driven healthcare SaaS from zero to production in 10 weeks with 40+ shipped features.",
  },
] as const;

const process = [
  [Search, "Understand", "Clarify the problem, users, constraints, and the evidence that would make the work successful."],
  [Hammer, "Design the boundary", "Choose the simplest architecture and define the contracts between interface, services, data, and infrastructure."],
  [Code2, "Build", "Ship the smallest useful slice, then expand it with tests, observability, and deliberate technical decisions."],
  [Activity, "Operate", "Migrate, measure, and improve the system after launch instead of treating deployment as the finish line."],
] as const;

export default function NewServices() {
  const heroAside = useRef<HTMLElement>(null);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !heroAside.current
    ) {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    heroAside.current.style.transform = `translate3d(${x * 4}px, ${y * 3}px, 0)`;
  };

  const resetPointer = () => {
    if (heroAside.current) {
      heroAside.current.style.transform = "translate3d(0, 0, 0)";
    }
  };

  return (
    <div className={styles.page}>
      <header className={styles.hero} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>
        <div className={styles.heroCopy}>
          <div className={styles.heroMeta}>
            <span>ENGINEERING SERVICES</span>
            <span>INTERFACE → INFRASTRUCTURE</span>
          </div>
          <h1>I build the systems behind the interface.</h1>
          <p>
            Full-stack and DevOps engineering for products that need a clear
            path from an early idea to dependable production software.
          </p>
          <div className={styles.heroActions}>
            <Link href="/contact">
              Start a conversation <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link href="/new-work">
              See selected work <ArrowUpRight aria-hidden="true" />
            </Link>
            <a href="#capabilities">
              Explore capabilities <ArrowDown aria-hidden="true" />
            </a>
          </div>
        </div>
        <aside ref={heroAside} className={styles.heroAside}>
          <p>Good engineering makes complexity feel smaller.</p>
          <dl>
            <div><dt>Scope</dt><dd>Product to production</dd></div>
            <div><dt>Mode</dt><dd>Build with the team</dd></div>
            <div><dt>Proof</dt><dd>Measured outcomes</dd></div>
          </dl>
        </aside>
      </header>

      <main>
        <section id="capabilities" className={styles.capabilities}>
          <div className={styles.sectionIntro}>
            <p className={styles.sectionLabel}>Capabilities</p>
            <h2>Four ways I help a product move forward.</h2>
            <p>Open a capability to see its working scope and the closest verified proof from my experience.</p>
          </div>
          <div className={styles.capabilityList}>
            {capabilities.map((capability) => (
              <details key={capability.number} className={styles.capability}>
                <summary>
                  <span className={styles.capabilityNumber}>{capability.number}</span>
                  <capability.icon className={styles.capabilityIcon} aria-hidden="true" />
                  <span className={styles.capabilityTitle}>{capability.title}</span>
                  <span className={styles.capabilitySummary}>{capability.summary}</span>
                  <span className={styles.openMark} aria-hidden="true">+</span>
                </summary>
                <div className={styles.capabilityDetail}>
                  <div className={styles.capabilityDetailInner}>
                    <p>{capability.summary}</p>
                    <ul>
                      {capability.scope.map((item) => (
                        <li key={item}><Check aria-hidden="true" />{item}</li>
                      ))}
                    </ul>
                    <p className={styles.proof}><strong>Verified proof</strong>{capability.proof}</p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>

        <RevealSection
          id="working-method"
          className={styles.process}
          initClassName={styles.processRevealInit}
          visibleClassName={styles.processRevealVisible}
        >
          <div className={styles.sectionIntro}>
            <p className={styles.sectionLabel}>Working method</p>
            <h2>Understand first. Operate after.</h2>
          </div>
          <ol>
            {process.map(([Icon, title, description], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div className={styles.processCopy}>
                  <Icon className={styles.processIcon} aria-hidden="true" />
                  <div><h3>{title}</h3><p>{description}</p></div>
                </div>
              </li>
            ))}
          </ol>
        </RevealSection>

        <section className={styles.proofStrip} aria-label="Verified engineering proof">
          <p className={styles.sectionLabel}>Verified outcomes</p>
          <div>
            <strong>40+</strong><span>features shipped</span>
            <strong>100+</strong><span>enterprise organizations</span>
            <strong>5k+</strong><span>users served</span>
            <strong>24%</strong><span>MTTR reduction</span>
          </div>
        </section>
      </main>

      <footer className={styles.close}>
        <p>Have a system that needs a clearer next step?</p>
        <Link href="/contact">Tell me what you are building <ArrowUpRight aria-hidden="true" /></Link>
      </footer>
    </div>
  );
}
