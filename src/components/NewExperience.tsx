"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { experienceData } from "@/constants";
import { calcDuration, formatDate } from "@/lib/dayjs";

type ExperienceItem = (typeof experienceData.items)[number];

const getRange = (item: ExperienceItem) =>
  `${formatDate(item.startDate)} – ${item.isCurrent ? "Present" : formatDate(item.endDate)}`;

const getMark = (company: string) =>
  company
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function CompanyMark({ item, large = false }: { item: ExperienceItem; large?: boolean }) {
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden border border-black/12 bg-white text-slate-950 dark:border-white/12 ${large ? "h-16 w-16 rounded-2xl" : "h-11 w-11 rounded-xl"}`}
    >
      {item.imgUrl ? (
        <Image
          src={item.imgUrl}
          alt={`${item.company} logo`}
          width={large ? 64 : 44}
          height={large ? 64 : 44}
          className="h-full w-full object-contain p-1.5"
        />
      ) : (
        <span className={`${large ? "text-lg" : "text-sm"} font-extrabold tracking-[-0.08em]`}>
          {getMark(item.company)}
        </span>
      )}
    </span>
  );
}

function CareerNavigator({ items, activeIndex }: { items: ExperienceItem[]; activeIndex: number }) {
  const scrollTo = (id: number) => {
    document.getElementById(`experience-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav aria-label="Career timeline" className="border-y border-black/12 dark:border-white/12">
      <div className="grid md:grid-cols-2 xl:grid-cols-4">
        {items.map((item, index) => {
          const active = index === activeIndex;
          return (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollTo(item.id)}
            aria-current={active ? "step" : undefined}
            className={`group flex min-h-28 items-center gap-4 border-black/12 px-4 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent dark:border-white/12 md:[&:nth-child(odd)]:border-r xl:border-r xl:last:border-r-0 ${active ? "bg-accent/10" : "hover:bg-black/[0.035] dark:hover:bg-white/[0.04]"}`}
          >
            <CompanyMark item={item} />
            <span className="min-w-0">
              <span className="block text-xs tabular-nums text-muted-foreground">{getRange(item)}</span>
              <span className="mt-2 block text-sm font-bold text-foreground transition-colors group-hover:text-accent">
                {item.company}
              </span>
              <span className="mt-1 block truncate text-xs text-muted-foreground">{item.title}</span>
            </span>
          </button>
          );
        })}
      </div>
    </nav>
  );
}

function StackLedger({ item }: { item: ExperienceItem }) {
  const tech = item.techStack ?? [];
  const visible = tech.slice(0, 6);
  const remaining = tech.slice(6);

  if (!tech.length) return null;

  const renderTechnologies = (entries: typeof tech) => (
    <ul className="flex flex-wrap gap-y-2 text-sm leading-7 text-foreground sm:text-[15px]">
      {entries.map((entry, index) => (
        <li key={entry.title} className="inline">
          {entry.title}
          {index < entries.length - 1 ? (
            <span className="px-2 text-black/25 dark:text-white/25" aria-hidden="true">·</span>
          ) : null}
        </li>
      ))}
    </ul>
  );

  return (
    <section
      data-stack-ledger
      aria-label={`${item.company} technology stack`}
      className="mt-12 border-t border-black/12 pt-6 dark:border-white/12 sm:mt-16 sm:pt-7"
    >
      <div className="grid gap-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-8">
        <h3 className="text-sm font-bold text-muted-foreground">Stack</h3>
        <div>
          {renderTechnologies(visible)}
          {remaining.length ? (
            <details className="group mt-3">
              <summary className="w-fit cursor-pointer list-none text-sm font-bold text-accent underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">View {remaining.length} more</span>
                <span className="hidden group-open:inline">Show less</span>
              </summary>
              <div className="mt-3" data-stack-expanded>
                {renderTechnologies(remaining)}
              </div>
            </details>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function ExperienceChapter({ item, index }: { item: ExperienceItem; index: number }) {
  const prefersReducedMotion = useReducedMotion();
  const duration = calcDuration(item.startDate, item.isCurrent ? new Date() : item.endDate);

  return (
    <motion.article
      id={`experience-${item.id}`}
      data-experience-index={index}
      className="scroll-mt-28 border-t border-black/12 py-14 first:border-t-0 dark:border-white/12 sm:py-20 lg:min-h-[78vh] lg:py-24"
      initial={prefersReducedMotion ? false : { opacity: 0.35, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div className="flex items-center gap-4">
          <CompanyMark item={item} large />
          <div>
            {item.linkedin ? (
              <Link
                href={item.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-lg font-bold text-foreground underline decoration-black/20 underline-offset-4 transition-colors hover:text-accent dark:decoration-white/20"
              >
                {item.company} <ArrowUpRight className="h-4 w-4" />
              </Link>
            ) : (
              <p className="text-lg font-bold text-foreground">{item.company}</p>
            )}
            <p className="mt-1 text-xs tabular-nums text-muted-foreground">
              {getRange(item)}{duration ? ` · ${duration}` : ""}
            </p>
            {item.isCurrent && item.companyUrl ? (
              <Link
                href={item.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex w-fit items-center gap-1 text-xs font-semibold text-accent underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
              >
                See me on the team page <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ) : null}
          </div>
        </div>
        {item.isCurrent ? (
          <span className="rounded-full bg-accent px-3 py-1.5 text-xs font-bold text-slate-950">Current role</span>
        ) : null}
      </div>

      <h2 className="mt-10 max-w-4xl text-balance text-3xl font-bold leading-[1.05] tracking-[-0.04em] text-foreground sm:text-4xl xl:text-5xl">
        {item.title}
      </h2>

      <ol className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
        {item.description.map((point) => (
          <li key={point} className="border-t border-black/12 pt-5 text-sm leading-7 text-muted-foreground dark:border-white/12 sm:text-[15px]">
            {point}
          </li>
        ))}
      </ol>

      <StackLedger item={item} />
    </motion.article>
  );
}

export default function NewExperience() {
  const items = useMemo(
    () => [...experienceData.items].sort((a, b) => b.startDate.getTime() - a.startDate.getTime()),
    [],
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const chapters = sectionRef.current?.querySelectorAll<HTMLElement>("[data-experience-index]");
    if (!chapters?.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveIndex(Number((visible.target as HTMLElement).dataset.experienceIndex));
      },
      { rootMargin: "-24% 0px -48% 0px", threshold: [0.08, 0.2, 0.45] },
    );

    chapters.forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="overflow-clip pb-28">
      <header className="mx-auto flex min-h-[calc(100svh-72px)] max-w-[92rem] flex-col justify-between px-4 pb-8 pt-14 sm:px-8 sm:pt-20 lg:px-12 xl:px-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="max-w-6xl text-balance text-[clamp(3rem,8vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.04em] text-foreground">
            From interface craft to production systems.
          </h1>
          <div className="mt-10 grid gap-8 border-t border-black/12 pt-7 dark:border-white/12 lg:grid-cols-[1.35fr_0.65fr]">
            <p className="max-w-3xl text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
              My work has moved through frontend product design, open-source AI infrastructure, multi-tenant platforms, and forward-deployed engineering. This is the path, the work, and the stack behind it.
            </p>
            <div className="flex items-end justify-between gap-5 lg:justify-end">
              <Link
                href="/new-work"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent dark:text-slate-950"
              >
                Explore projects <ArrowUpRight className="h-4 w-4" />
              </Link>
              <ArrowDown className="hidden h-5 w-5 text-accent sm:block" aria-hidden="true" />
            </div>
          </div>
        </motion.div>

        <div className="mt-16">
          <CareerNavigator items={items} activeIndex={activeIndex} />
        </div>
      </header>

      <div className="mx-auto mt-10 max-w-[92rem] px-4 sm:px-8 lg:px-12 xl:px-16">
        {items.map((item, index) => (
          <ExperienceChapter key={item.id} item={item} index={index} />
        ))}
      </div>

      <footer className="mx-auto mt-10 max-w-[92rem] border-t border-black/12 px-4 pt-12 dark:border-white/12 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <p className="max-w-3xl text-3xl font-bold leading-tight tracking-[-0.04em] text-foreground sm:text-4xl">
            The throughline is ownership: interface, backend, infrastructure, and delivery.
          </p>
          <Link href="/contact" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-accent hover:underline hover:underline-offset-4">
            Start a conversation <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </footer>
    </section>
  );
}
