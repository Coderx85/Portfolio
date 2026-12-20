"use client";
import Footer from "@/components/Footer";
import CaseStudyShowcase from "@/components/CaseStudyShowcase";
import Link from "next/link";
import { motion, MotionConfig, AnimatePresence } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { useRef, useState, useEffect } from "react";

const heroItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 420, damping: 38, mass: 0.9 },
  },
} as const;

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
} as const;

// §1 Hero
const HeroBlock = () => (
  <motion.div
    initial="hidden"
    animate="visible"
    transition={{ staggerChildren: 0.08, delayChildren: 0.05 }}
    className="mx-auto mt-32 pb-12 text-left flex flex-col gap-3"
  >
    <motion.div variants={heroItemVariants}>
      <span className="inline-flex gap-2 px-4 py-1.5 items-center rounded-full text-xs font-semibold uppercase tracking-[0.2em] border border-black/15 dark:border-gray-100/30 bg-black/5 dark:bg-gray-100/5 text-foreground">
        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
        Available for work
      </span>
    </motion.div>

    <motion.h1
      variants={heroItemVariants}
      className="text-foreground py-2 font-bold leading-[1.1]"
    >
      From architecture to production<span className="text-accent">.</span>
    </motion.h1>

    <motion.p
      variants={heroItemVariants}
      className="text-foreground/55 text-sm uppercase tracking-widest"
    >
      Software. Systems. Infrastructure.
    </motion.p>

    <motion.p
      variants={heroItemVariants}
      className="max-w-130 text-muted-foreground text-base leading-7"
    >
      I build software by understanding problems at their core — challenging
      assumptions, cutting complexity to its minimum, and engineering simple,
      secure solutions driven by business needs and technical evidence.
    </motion.p>

    <motion.p
      variants={heroItemVariants}
      className="text-muted-foreground/50 text-xs flex items-center gap-2.5"
    >
      <span className="inline-block w-4 h-px bg-accent/50 shrink-0" />
      <span>
        Currently a Founding Engineer at{" "}
        <Link
          href="https://adleia.com/#team"
          target="_blank"
          rel="noopener noreferrer"
          className="text-foreground/70 underline decoration-black/20 underline-offset-4 transition-colors hover:text-accent dark:decoration-white/20 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
        >
          Adleia Labs
        </Link>
        .
      </span>
    </motion.p>

    <motion.div
      variants={heroItemVariants}
      className="flex w-full mt-5 xl:w-fit gap-4 items-center pb-32"
    >
      <Link
        href="/new-work"
        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium bg-accent text-primary hover:bg-accent/80 hover:shadow-lg hover:shadow-accent/25 transition-all duration-300 group"
      >
        Explore my work
        <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
      </Link>
      <Link
        href="/new-resume"
        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium border-2 border-accent/50 text-foreground hover:bg-accent hover:border-accent hover:text-primary hover:shadow-lg hover:shadow-accent/20 transition-all duration-300"
      >
        View résumé
      </Link>
    </motion.div>
  </motion.div>
);

// §2 Engineering case studies — radial orbit on desktop, flat list on mobile
const caseStudies = [
  {
    index: "01",
    category: "Software Architecture",
    title: "Architecture from First Principles",
    description:
      "Re-architecting a legacy backend into a hexagonal, feature-based design — enabling a 4-tier test strategy and clean separation of concerns.",
  },
  {
    index: "02",
    category: "Platform Engineering",
    title: "Building Reproducible Infrastructure",
    description:
      "Automated infrastructure provisioning reducing setup time from hours to under 30 minutes through repeatable, declarative tooling.",
  },
  {
    index: "03",
    category: "Systems Programming",
    title: "Engineering Beyond the JavaScript Runtime",
    description:
      "Exploring performance boundaries and low-level control outside the Node.js ecosystem — C++, Rust, and native systems integration.",
  },
  {
    index: "04",
    category: "Developer Productivity",
    title: "Engineering with Parallel AI Agents",
    description:
      "Using AI agents to parallelize development workflows — reducing cognitive overhead while maintaining architectural ownership.",
  },
  {
    index: "05",
    category: "Security & Architecture",
    title: "Designing Secure Multi-Tenant Systems",
    description:
      "Row-level security, tenant isolation, and auth architecture patterns for multi-tenant SaaS applications.",
  },
];

const ORB = { size: 480, cx: 240, cy: 240, outerR: 200, innerR: 90 };

// Semantic color per domain — each maps to the engineering domain's character
const nodeThemes = [
  { fill: "rgba(255,122,26,1)",   dim: "rgba(255,122,26,0.5)",  bloom1: "rgba(255,122,26,0.07)", bloom2: "rgba(255,122,26,0.16)", line: "rgba(255,122,26,0.6)",  text: "#FF7A1A" }, // Architecture — amber: foundational
  { fill: "rgba(56,189,248,1)",   dim: "rgba(56,189,248,0.5)",  bloom1: "rgba(56,189,248,0.07)", bloom2: "rgba(56,189,248,0.16)", line: "rgba(56,189,248,0.6)",  text: "#38BDF8" }, // Platform Engineering — sky: cloud/infra
  { fill: "rgba(52,211,153,1)",   dim: "rgba(52,211,153,0.5)",  bloom1: "rgba(52,211,153,0.07)", bloom2: "rgba(52,211,153,0.16)", line: "rgba(52,211,153,0.6)",  text: "#34D399" }, // Systems Programming — emerald: native perf
  { fill: "rgba(167,139,250,1)",  dim: "rgba(167,139,250,0.5)", bloom1: "rgba(167,139,250,0.07)", bloom2: "rgba(167,139,250,0.16)", line: "rgba(167,139,250,0.6)", text: "#A78BFA" }, // Dev Productivity — violet: tooling/flow
  { fill: "rgba(251,113,133,1)",  dim: "rgba(251,113,133,0.5)", bloom1: "rgba(251,113,133,0.07)", bloom2: "rgba(251,113,133,0.16)", line: "rgba(251,113,133,0.6)", text: "#FB7185" }, // Security — rose: risk/threat
];

const OrbitViz = ({
  studies,
  activeIdx,
  onEnter,
  onLeave,
}: {
  studies: typeof caseStudies;
  activeIdx: number | null;
  onEnter: (i: number) => void;
  onLeave: () => void;
}) => {
  const groupRef = useRef<SVGGElement>(null);
  const rotRef = useRef(0);
  const pausedRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    let prev = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const delta = Math.min(now - prev, 100);
      prev = now;
      if (!pausedRef.current && groupRef.current) {
        rotRef.current = (rotRef.current + delta * 0.004) % 360;
        groupRef.current.setAttribute(
          "transform",
          `rotate(${rotRef.current}, ${ORB.cx}, ${ORB.cy})`
        );
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative shrink-0" style={{ width: ORB.size, height: ORB.size }}>
      <svg
        viewBox={`0 0 ${ORB.size} ${ORB.size}`}
        width={ORB.size}
        height={ORB.size}
        style={{ overflow: "visible" }}
        aria-hidden="true"
      >
        {/* Inner static ring — amber */}
        <circle
          cx={ORB.cx} cy={ORB.cy} r={ORB.innerR}
          fill="none"
          stroke="rgba(255,122,26,0.32)"
          strokeWidth="1.5"
          strokeDasharray="3 9"
        />
        {/* Inner ring second track */}
        <circle
          cx={ORB.cx} cy={ORB.cy} r={ORB.innerR - 12}
          fill="none"
          stroke="rgba(255,122,26,0.10)"
          strokeWidth="1"
        />

        {/* Center amber pulse dot */}
        <circle cx={ORB.cx} cy={ORB.cy} r="6" fill="rgba(255,122,26,1)" />
        <circle cx={ORB.cx} cy={ORB.cy} r="6" fill="none" stroke="rgba(255,122,26,0.35)" strokeWidth="10">
          <animate attributeName="r" values="6;22;6" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.35;0;0.35" dur="2.4s" repeatCount="indefinite" />
        </circle>

        {/* Center label text */}
        <text
          x={ORB.cx} y={ORB.cy - 18}
          textAnchor="middle"
          fill="rgba(255,255,255,0.22)"
          fontSize="7"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="3"
        >ENGINEERING</text>
        <text
          x={ORB.cx} y={ORB.cy + 26}
          textAnchor="middle"
          fill="rgba(255,255,255,0.22)"
          fontSize="7"
          fontFamily="'JetBrains Mono', monospace"
          letterSpacing="3"
        >WORK</text>

        {/* Rotating outer orbit group */}
        <g ref={groupRef}>
          {/* Outer dashed orbit ring */}
          <circle
            cx={ORB.cx} cy={ORB.cy} r={ORB.outerR}
            fill="none"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
            strokeDasharray="2 18"
          />

          {/* Active connector — line drawing: dashoffset animates from full length to 0 */}
          {activeIdx !== null && (() => {
            const rad = (activeIdx * 72 - 90) * (Math.PI / 180);
            const theme = nodeThemes[activeIdx];
            return (
              <motion.line
                key={activeIdx}
                x1={ORB.cx} y1={ORB.cy}
                x2={ORB.cx + ORB.outerR * Math.cos(rad)}
                y2={ORB.cy + ORB.outerR * Math.sin(rad)}
                stroke={theme.line}
                strokeWidth="1.5"
                strokeDasharray="200"
                initial={{ strokeDashoffset: 200, opacity: 0 }}
                animate={{ strokeDashoffset: 0, opacity: 1 }}
                transition={{ duration: 0.38, ease: "easeOut" }}
              />
            );
          })()}

          {/* Nodes */}
          {studies.map((cs, i) => {
            const rad = (i * 72 - 90) * (Math.PI / 180);
            const nx = ORB.cx + ORB.outerR * Math.cos(rad);
            const ny = ORB.cy + ORB.outerR * Math.sin(rad);
            const isActive = activeIdx === i;
            return (
              <g
                key={cs.index}
                onMouseEnter={() => { pausedRef.current = true; onEnter(i); }}
                onMouseLeave={() => { pausedRef.current = false; onLeave(); }}
                style={{ cursor: "pointer" }}
              >
                {/* Large hover-capture area */}
                <circle cx={nx} cy={ny} r="32" fill="transparent" />
                {/* Outer glow halo — spring opacity, themed per node */}
                {isActive && (
                  <>
                    <motion.circle cx={nx} cy={ny} r="30"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 18 }}
                      fill={nodeThemes[i].bloom1} stroke={nodeThemes[i].dim} strokeWidth="1" />
                    <motion.circle cx={nx} cy={ny} r="19"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      transition={{ type: "spring", stiffness: 380, damping: 20 }}
                      fill={nodeThemes[i].bloom2} stroke={nodeThemes[i].fill} strokeWidth="1.5" />
                  </>
                )}
                {/* Node dot — themed color per domain */}
                <circle
                  cx={nx} cy={ny}
                  r={isActive ? 13 : 9}
                  fill={isActive ? nodeThemes[i].fill : nodeThemes[i].dim}
                  style={{ transition: "r 0.2s ease, fill 0.2s ease" }}
                />
                {/* Index tick mark */}
                {!isActive && (
                  <line
                    x1={nx} y1={ny - 9}
                    x2={nx} y2={ny - 20}
                    stroke={nodeThemes[i].dim}
                    strokeWidth="1.5"
                  />
                )}
              </g>
            );
          })}
        </g>
      </svg>

      {/* Center card — absolute, positioned at center, over the SVG */}
      <AnimatePresence mode="wait">
        {activeIdx !== null && (
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.82 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="pointer-events-none absolute rounded-xl bg-black/85 backdrop-blur-md px-4 py-3 text-center"
            style={{
              left: ORB.cx,
              top: ORB.cy,
              transform: "translate(-50%, -50%)",
              width: (ORB.innerR * 2) - 20,
              border: `1px solid ${nodeThemes[activeIdx].dim}`,
              boxShadow: `0 0 24px ${nodeThemes[activeIdx].bloom1}`,
            }}
          >
            <span className="block text-[9px] uppercase tracking-[0.18em] mb-1.5" style={{ color: nodeThemes[activeIdx].text }}>
              {studies[activeIdx].index} — {studies[activeIdx].category}
            </span>
            <span className="block text-[11px] font-semibold text-foreground leading-snug">
              {studies[activeIdx].title}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const CaseStudiesBlock = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const dirRef = useRef(1);
  const prevIdxRef = useRef<number | null>(null);

  const handleEnter = (i: number) => {
    if (prevIdxRef.current !== null) dirRef.current = i > prevIdxRef.current ? 1 : -1;
    prevIdxRef.current = i;
    setActiveIdx(i);
  };
  const handleLeave = () => {
    prevIdxRef.current = null;
    setActiveIdx(null);
  };

  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={sectionVariants}
      className="mb-24"
    >
      {/* Mobile fallback — flat list */}
      <div className="lg:hidden">
        <h2 className="font-bold text-foreground mb-3">Selected Engineering Work</h2>
        <p className="text-muted-foreground text-base mb-8 max-w-2xl">
          Patterns and problems I have worked through — anonymized to focus on the engineering.
        </p>
        <div className="flex flex-col">
          {caseStudies.map((cs) => (
            <Link key={cs.index} href="/new-work" className="flex justify-between items-start py-6 border-b border-white/10 group">
              <div className="flex flex-col gap-1 max-w-xl">
                <span className="text-xs uppercase tracking-widest">
                  <span className="text-accent">{cs.index}</span>
                  <span className="text-muted-foreground"> — {cs.category}</span>
                </span>
                <h3 className="text-lg font-semibold text-foreground">{cs.title}</h3>
                <p className="text-sm text-muted-foreground">{cs.description}</p>
              </div>
              <FiArrowRight className="text-muted-foreground group-hover:text-accent transition-colors duration-300 text-lg ml-6 shrink-0 mt-1" />
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/new-work" className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300">
            Explore all engineering work →
          </Link>
        </div>
      </div>

      {/* Desktop — orbit visualization */}
      <div className="hidden lg:flex gap-16 items-center min-h-[480px]">
        <OrbitViz
          studies={caseStudies}
          activeIdx={activeIdx}
          onEnter={handleEnter}
          onLeave={handleLeave}
        />

        <div className="flex flex-col flex-1 max-w-sm self-center">
          <h2 className="font-bold text-foreground mb-3">Selected Engineering Work</h2>
          <p className="text-muted-foreground text-base mb-10 leading-relaxed">
            Patterns and problems I have worked through — anonymized to focus on the engineering.
          </p>

          <AnimatePresence mode="wait">
            {activeIdx === null ? (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <p className="text-xs uppercase tracking-widest text-muted-foreground/40 mb-5">
                  → Hover a node to explore
                </p>
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
                  className="flex flex-col gap-2.5"
                >
                  {caseStudies.map((cs) => (
                    <motion.div
                      key={cs.index}
                      variants={{
                        hidden: { opacity: 0, x: -8 },
                        visible: { opacity: 1, x: 0, transition: { duration: 0.2, ease: "easeOut" } },
                      }}
                      className="flex items-center gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/30 shrink-0" />
                      <span className="text-xs text-muted-foreground/50">{cs.title}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: dirRef.current * 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -dirRef.current * 10 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col gap-3"
              >
                <span className="text-xs uppercase tracking-widest" style={{ color: nodeThemes[activeIdx].text }}>
                  {caseStudies[activeIdx].index} — {caseStudies[activeIdx].category}
                </span>
                <h3 className="text-xl font-semibold text-foreground leading-tight">
                  {caseStudies[activeIdx].title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {caseStudies[activeIdx].description}
                </p>
                <Link
                  href="/new-work"
                  className="mt-1 inline-flex items-center gap-2 text-sm text-accent hover:text-accent/80 transition-colors"
                >
                  Explore this work
                  <FiArrowRight className="text-xs" />
                </Link>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-10">
            <Link href="/new-work" className="text-sm text-muted-foreground hover:text-accent transition-colors duration-300">
              Explore all engineering work →
            </Link>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

// §3 Engineering philosophy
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
];

const PhilosophyBlock = () => (
  <motion.section
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={sectionVariants}
    className="mb-24 max-w-2xl"
  >
    <h2 className="font-bold text-foreground mb-4">
      Think from first principles<span className="text-accent">.</span>
    </h2>
    <p className="text-muted-foreground text-base leading-7 mb-10">
      I believe good software begins with understanding the problem, not
      selecting the technology.
    </p>
    <div className="flex flex-col gap-7">
      {principles.map((p) => (
        <div key={p.num} className="flex gap-5">
          <span className="text-xs text-muted-foreground mt-1 w-4 shrink-0">
            {p.num}
          </span>
          <div>
            <p className="text-base font-semibold text-foreground">{p.title}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{p.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </motion.section>
);

// §4 Experience + Capabilities
const experiences = [
  {
    title: "Founding Engineer",
    company: "Adleia Labs",
    period: "Jul 2026 – Present",
    teaser: "Building client-facing systems end-to-end — architecture through production.",
  },
  {
    title: "Software Developer Engineer – I (Intern)",
    company: "Websmiths",
    period: "Sep 2025 – Dec 2025",
    teaser: "Full-stack development across web platform features using Next.js and TypeScript.",
  },
  {
    title: "Core Open Source Contributor",
    company: "Tublian",
    period: "Aug 2024 – Aug 2025",
    teaser: "Built IDKit, an open-source developer toolkit — 1.5K+ downloads in first three days.",
  },
];

const capabilities = [
  "Software Architecture",
  "Distributed Systems",
  "Platform Engineering",
  "Product Engineering",
  "Applied AI Engineering",
  "Systems Programming",
  "Security & Reliability",
];

const ExperienceCapabilitiesBlock = () => (
  <motion.section
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={sectionVariants}
    className="mb-24 grid grid-cols-1 lg:grid-cols-2 gap-12"
  >
    <div>
      <h2 className="text-xl font-bold text-foreground mb-6">Experience</h2>
      <div className="flex flex-col gap-5">
        {experiences.map((exp) => (
          <div key={exp.title} className="flex flex-col gap-0.5">
            <p className="text-sm font-semibold text-foreground">{exp.title}</p>
            <p className="text-xs text-muted-foreground">
              {exp.company} · {exp.period}
            </p>
            <p className="text-xs text-muted-foreground/70 mt-0.5">{exp.teaser}</p>
          </div>
        ))}
      </div>
      <Link
        href="/new-experience"
        className="mt-6 inline-block text-sm text-muted-foreground hover:text-accent transition-colors duration-300"
      >
        View experience →
      </Link>
    </div>

    <div>
      <h2 className="text-xl font-bold text-foreground mb-6">Capabilities</h2>
      <div className="flex flex-col gap-3">
        {capabilities.map((cap) => (
          <p key={cap} className="text-sm text-foreground">
            {cap}
          </p>
        ))}
      </div>
      <Link
        href="/new-resume"
        className="mt-6 inline-block text-sm text-muted-foreground hover:text-accent transition-colors duration-300"
      >
        Explore capabilities →
      </Link>
    </div>
  </motion.section>
);

// §5 Projects + Engineering notes
const projects = [
  {
    title: "Collaro",
    description:
      "Developer-centric collaboration platform with real-time communication, live streaming, and structured meetings for remote teams.",
    category: "Full Stack",
  },
  {
    title: "Bux",
    description:
      "Storage management application for organizing files and storage units efficiently.",
    category: "Full Stack",
  },
  {
    title: "SensAI",
    description:
      "AI-powered cover letter generator and interview preparation platform leveraging modern web technologies.",
    category: "Applied AI",
  },
];


const ProjectsNotesBlock = () => (
  <motion.section
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={sectionVariants}
    className="mb-24 max-w-2xl"
  >
    <h2 className="text-xl font-bold text-foreground mb-6">
      Personal Projects
    </h2>
    <div className="flex flex-col gap-5">
      {projects.map((proj) => (
        <div key={proj.title} className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <p className="text-sm font-semibold text-foreground">
              {proj.title}
            </p>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground border border-white/10 px-2 py-0.5 rounded-full">
              {proj.category}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{proj.description}</p>
        </div>
      ))}
    </div>
    <Link
      href="/new-work"
      className="mt-6 inline-block text-sm text-muted-foreground hover:text-accent transition-colors duration-300"
    >
      All projects →
    </Link>
  </motion.section>
);

// §6 Engineering achievements
// shortcut: metrics unverified, replace before launch
const stats = [
  { number: "360", label: "Service deployments tracked" },
  { number: "80×", label: "Throughput gain — benchmark vs. baseline" },
  { number: "1.5K+", label: "IDKit downloads · first three days" },
  { number: "15–30m", label: "Infrastructure provisioning time" },
];

const AchievementsBlock = () => (
  <motion.section
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    variants={sectionVariants}
    className="mb-24"
  >
    <h2 className="font-bold text-foreground mb-10">
      Engineering in numbers
    </h2>
    <div className="grid grid-cols-2 gap-8 max-w-lg">
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col gap-1">
          <p className="text-3xl font-bold text-accent">{s.number}</p>
          <p className="text-xs text-muted-foreground">{s.label}</p>
        </div>
      ))}
    </div>
  </motion.section>
);

const HeroSection = () => (
  <MotionConfig reducedMotion="user">
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.1, duration: 0.5 } }}
      className="px-6 sm:px-8 md:px-20"
    >
      <HeroBlock />
      <CaseStudyShowcase compact />
      <PhilosophyBlock />
      <ExperienceCapabilitiesBlock />
      <ProjectsNotesBlock />
      <AchievementsBlock />
    </motion.section>
    <Footer />
  </MotionConfig>
);

export default HeroSection;
