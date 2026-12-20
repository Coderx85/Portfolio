"use client";

import type { CaseStudy } from "@/constants/caseStudies";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

const CaseStudyPage = ({ study, next }: { study: CaseStudy; next: CaseStudy }) => {
  const pageRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: pageRef, offset: ["start start", "end end"] });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  return (
    <main
      ref={pageRef}
      className="relative overflow-hidden"
      style={{ "--study-accent": study.theme.accent, "--study-soft": study.theme.accentSoft, "--study-glow": study.theme.glow } as React.CSSProperties}
    >
      <motion.div className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left" style={{ scaleX, background: study.theme.accent }} />

      <section className="relative px-5 pb-20 pt-28 sm:px-8 md:px-20 lg:pb-28 lg:pt-36">
        <div aria-hidden="true" className="absolute left-1/2 top-0 h-[520px] w-[760px] -translate-x-1/2 rounded-full opacity-50 blur-[120px]" style={{ background: study.theme.glow }} />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-16 flex items-center justify-between gap-4">
            <Link href="/case-studies" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent">
              <ArrowLeft className="h-4 w-4" /> All case studies
            </Link>
            <a href={study.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent">
              Visit product <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="grid gap-12 lg:grid-cols-[1fr_0.55fr] lg:items-end"
          >
            <div>
              <motion.div variants={reveal} transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }} className="mb-7 flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border text-lg font-bold" style={{ borderColor: study.theme.glow, background: study.theme.accentSoft, color: study.theme.accent }}>
                  {study.theme.mark}
                </span>
                <span className="text-sm text-muted-foreground">{study.status}</span>
              </motion.div>
              <motion.h1 variants={reveal} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="max-w-5xl text-balance text-5xl font-bold tracking-[-0.055em] text-foreground sm:text-7xl xl:text-[7rem] xl:leading-[0.92]">
                {study.name}<span style={{ color: study.theme.accent }}>.</span>
              </motion.h1>
              <motion.p variants={reveal} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="mt-8 max-w-3xl text-balance text-xl leading-8 text-foreground/80 sm:text-2xl sm:leading-9">
                {study.strapline}
              </motion.p>
            </div>
            <motion.p variants={reveal} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} className="max-w-xl text-sm leading-7 text-muted-foreground lg:pb-2">
              {study.summary}
            </motion.p>
          </motion.div>

          <motion.dl
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-black/10 bg-black/10 dark:border-white/10 dark:bg-white/10 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              ["Role", study.role],
              ["Period", study.period],
              ["Stack", study.stack.join(" · ")],
              ["Status", study.status],
            ].map(([label, value]) => (
              <div key={label} className="bg-white/70 p-6 backdrop-blur-xl dark:bg-[#0d0e11]/90">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd className="mt-2 text-sm leading-6 text-foreground">{value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 md:px-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-8 text-sm text-muted-foreground">At a glance</p>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-black/10 bg-black/10 dark:border-white/10 dark:bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {study.highlights.map((highlight, index) => (
              <motion.div
                key={highlight.label}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className="min-h-48 bg-white/70 p-6 backdrop-blur-xl dark:bg-[#0d0e11]/90"
              >
                <p className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl" style={{ color: study.theme.accent }}>{highlight.value}</p>
                <p className="mt-8 text-sm font-semibold text-foreground">{highlight.label}</p>
                {highlight.note ? <p className="mt-2 text-xs leading-5 text-muted-foreground">{highlight.note}</p> : null}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="px-5 py-16 sm:px-8 md:px-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[240px_1fr] lg:gap-24">
          <aside className="hidden lg:block">
            <nav className="sticky top-28 space-y-3 border-l border-black/10 pl-5 dark:border-white/10" aria-label="Case study sections">
              {study.sections.map((section) => (
                <a key={section.id} href={`#${section.id}`} className="block text-xs text-muted-foreground transition-colors hover:text-accent">
                  {section.title}
                </a>
              ))}
              <a href="#timeline" className="block text-xs text-muted-foreground transition-colors hover:text-accent">Timeline</a>
            </nav>
          </aside>

          <div>
            {study.sections.map((section, sectionIndex) => (
              <motion.section
                id={section.id}
                key={section.id}
                initial={reduceMotion ? false : { opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="scroll-mt-28 border-t border-black/10 py-16 first:border-t-0 first:pt-0 dark:border-white/10 lg:py-24"
              >
                <span className="text-xs text-muted-foreground">0{sectionIndex + 1}</span>
                <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl">{section.title}</h2>
                {section.intro ? <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground">{section.intro}</p> : null}
                <div className="mt-12 grid gap-4 md:grid-cols-2">
                  {section.items.map((item, itemIndex) => (
                    <motion.article
                      key={item.title}
                      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.55, delay: itemIndex * 0.06 }}
                      className="rounded-3xl border border-black/10 bg-white/45 p-6 backdrop-blur-lg dark:border-white/10 dark:bg-white/[0.035] sm:p-8"
                    >
                      {item.note ? <span className="mb-8 inline-block rounded-full border px-3 py-1 text-[10px]" style={{ borderColor: study.theme.glow, color: study.theme.accent }}>{item.note}</span> : null}
                      <h3 className="text-xl font-semibold tracking-[-0.025em] text-foreground">{item.title}</h3>
                      <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.body}</p>
                    </motion.article>
                  ))}
                </div>
              </motion.section>
            ))}

            <section id="timeline" className="scroll-mt-28 border-t border-black/10 py-16 dark:border-white/10 lg:py-24">
              <p className="text-xs text-muted-foreground">Timeline</p>
              <div className="mt-10 grid gap-8 sm:grid-cols-2">
                {study.timeline.map((event, index) => (
                  <motion.div
                    key={`${event.date}-${event.title}`}
                    initial={reduceMotion ? false : { opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    className="relative border-l border-black/15 pl-6 dark:border-white/15"
                  >
                    <span className="absolute -left-1 top-1 h-2 w-2 rounded-full" style={{ background: study.theme.accent, boxShadow: `0 0 18px ${study.theme.glow}` }} />
                    <p className="text-xs" style={{ color: study.theme.accent }}>{event.date}</p>
                    <p className="mt-2 text-sm text-foreground">{event.title}</p>
                  </motion.div>
                ))}
              </div>
            </section>

            <section className="my-12 overflow-hidden rounded-[2rem] border border-black/10 p-8 dark:border-white/10 sm:p-12" style={{ background: study.theme.accentSoft }}>
              <p className="text-xs text-muted-foreground">What carried forward</p>
              <p className="mt-6 max-w-4xl text-2xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-4xl">{study.takeaway}</p>
            </section>
          </div>
        </div>
      </div>

      <section className="px-5 pb-28 pt-12 sm:px-8 md:px-20">
        <Link href={`/case-studies/${next.slug}`} className="group mx-auto flex max-w-7xl items-end justify-between gap-8 border-t border-black/10 pt-12 dark:border-white/10">
          <div>
            <p className="text-sm text-muted-foreground">Next case study</p>
            <p className="mt-3 text-4xl font-bold tracking-[-0.045em] text-foreground transition-colors group-hover:text-accent sm:text-6xl">{next.name}</p>
          </div>
          <ArrowRight className="h-8 w-8 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-2 group-hover:text-accent" />
        </Link>
      </section>
    </main>
  );
};

export default CaseStudyPage;
