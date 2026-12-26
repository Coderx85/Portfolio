"use client";

import { caseStudies, type CaseStudy } from "@/constants/caseStudies";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { CSSProperties } from "react";

const CardMotif = ({ study }: { study: CaseStudy }) => {
  if (study.theme.motif === "orbit") {
    return (
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-52 overflow-hidden">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute right-5 -top-8 h-40 w-40 rounded-full border border-dashed" style={{ borderColor: study.theme.accent }} />
        <div className="absolute right-20 top-12 h-5 w-5 rounded-full" style={{ background: study.theme.accent, boxShadow: `0 0 32px ${study.theme.glow}` }} />
        <div className="absolute left-8 top-8 flex gap-1.5">
          {[35, 58, 44, 72, 52].map((height, index) => (
            <motion.span
              key={height}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="block w-1 origin-bottom rounded-full"
              style={{ height, background: index === 3 ? study.theme.accent : study.theme.accentAlt }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (study.theme.motif === "grid") {
    return (
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-56 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `linear-gradient(${study.theme.ink}18 1px, transparent 1px), linear-gradient(90deg, ${study.theme.ink}18 1px, transparent 1px)`,
            backgroundSize: "34px 34px",
          }}
        />
        <div className="absolute right-6 top-8 w-48 rounded-2xl bg-white/85 p-4 shadow-xl shadow-black/10 transition-transform duration-700 group-hover:-translate-y-2 group-hover:rotate-1">
          <p className="text-[9px] tracking-widest" style={{ color: study.theme.ink }}>FUZEN ECOSYSTEM</p>
          {["INTELLIGENCE", "CAPABILITY", "ACTION"].map((item, index) => (
            <div key={item} className="mt-3 flex items-center gap-2 border-t border-black/10 pt-2">
              <span className="h-1.5 w-1.5" style={{ background: index === 1 ? study.theme.accentAlt : study.theme.accent }} />
              <span className="text-[8px]" style={{ color: study.theme.ink }}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-0 h-56 overflow-hidden">
      <div
        className="absolute inset-0 opacity-35"
        style={{ backgroundImage: `radial-gradient(${study.theme.ink} 1.3px, transparent 1.3px)`, backgroundSize: "7px 7px", maskImage: "linear-gradient(to bottom, black, transparent)" }}
      />
      {[0, 1, 2].map((line) => (
        <motion.div
          key={line}
          initial={{ x: line % 2 ? 70 : -70, rotate: -22 }}
          whileInView={{ x: 0, rotate: -22 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: line * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -top-20 h-80 w-10 rounded-full border-8 opacity-80"
          style={{ left: `${34 + line * 16}%`, borderColor: line === 1 ? "rgba(255,255,255,.7)" : study.theme.accent }}
        />
      ))}
      <span className="absolute right-7 top-7 rounded-full px-3 py-1 text-[9px] font-bold" style={{ background: study.theme.accent, color: study.theme.ink }}>COMPOSITES</span>
    </div>
  );
};

const CaseStudyShowcase = ({ compact = false }: { compact?: boolean }) => {
  const reduceMotion = useReducedMotion();

  return (
    <section className={compact ? "mb-28" : "px-5 pb-28 pt-28 sm:px-8 md:px-20"}>
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-7xl"
      >
        <div className="mb-10 grid gap-6 border-b border-black/10 pb-8 dark:border-white/10 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm text-accent">Case studies</p>
            <h2 className="max-w-4xl text-balance text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl xl:text-6xl">
              Systems are clearest when the decisions stay visible.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground lg:justify-self-end">
            Three products, one evolving engineering practice. Each card borrows the product language it helped bring to life.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {caseStudies.map((study, index) => (
            <motion.article
              key={study.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={reduceMotion ? undefined : {
                y: -8,
                borderColor: study.theme.action,
                boxShadow: `0 22px 54px -28px ${study.theme.action}CC`,
                transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
              }}
              className="group relative min-h-[500px] overflow-hidden rounded-3xl border p-6 sm:p-8"
              style={{
                "--study-accent": study.theme.accent,
                "--study-action": study.theme.action,
                color: study.theme.ink,
                background: study.theme.surface,
                borderColor: `${study.theme.ink}24`,
              } as CSSProperties}
            >
              <CardMotif study={study} />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `radial-gradient(circle at 75% 100%, ${study.theme.action}32, transparent 48%)` }}
              />

              <div className="relative flex h-full flex-col pt-40">
                <div className="mb-12 flex items-center justify-between">
                  {study.theme.logo ? (
                    <span
                      className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl border-2 p-1.5 transition-[transform,border-color] duration-300 group-hover:scale-105 group-hover:border-[var(--study-action)]"
                      style={{
                        borderColor: `${study.theme.action}99`,
                        background: study.theme.logo.surface,
                      }}
                    >
                      <Image
                        src={study.theme.logo.src}
                        alt=""
                        aria-hidden="true"
                        width={64}
                        height={64}
                        className={`h-full w-full ${study.theme.logo.fit === "cover" ? "rounded-xl object-cover" : "object-contain"}`}
                      />
                    </span>
                  ) : (
                    <span
                      className="grid h-14 min-w-14 place-items-center rounded-2xl border px-3 text-lg font-bold"
                      style={{ borderColor: study.theme.glow, background: study.theme.accentSoft, color: study.theme.accent }}
                    >
                      {study.theme.mark}
                    </span>
                  )}
                  <span className="text-[10px] opacity-55">{study.status}</span>
                </div>

                <div className="mt-auto">
                  <p className="mb-3 text-xs opacity-60">{study.role}</p>
                  <h3 className="text-3xl font-bold tracking-[-0.04em]" style={{ color: study.theme.ink }}>{study.name}</h3>
                  <p className="mt-4 text-sm leading-6 opacity-70">{study.strapline}</p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {study.stack.slice(0, 3).map((item) => (
                      <span key={item} className="rounded-full border px-3 py-1 text-[11px] opacity-70" style={{ borderColor: `${study.theme.ink}24` }}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/case-studies/${study.slug}`}
                    className="relative mt-8 inline-flex w-full items-center justify-between overflow-hidden rounded-full border px-5 py-3.5 text-sm font-semibold transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-offset-3 group-hover:-translate-y-0.5"
                    style={{
                      background: study.theme.action,
                      borderColor: study.theme.action,
                      color: study.theme.actionInk,
                      outlineColor: study.theme.action,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                      style={{ background: study.theme.actionHover }}
                    />
                    <span className="relative">Read the case study</span>
                    <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {compact ? (
          <Link href="/case-studies" className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-accent">
            View the complete case-study collection <ArrowUpRight className="h-4 w-4" />
          </Link>
        ) : null}
      </motion.div>
    </section>
  );
};

export default CaseStudyShowcase;
