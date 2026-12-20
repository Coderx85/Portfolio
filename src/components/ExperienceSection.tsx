"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { experienceData } from "@/constants";
import { HiBriefcase, HiCalendarDays } from "react-icons/hi2";
import Link from "next/link";
import { calcDuration, formatDate } from "@/lib/dayjs";
import { ArrowUpRight, Briefcase } from "lucide-react";
import TechShowcasePanel from "./experience/TechShowcasePanel";
import Image from "next/image";

const EXPERIENCE_ACCENTS = ["#ff7a1a", "#166466"] as const;
const CUBE_TECH_SLOTS = 4;

type TMode = "half" | "full";
type ExperienceItem = (typeof experienceData.items)[number];

const dateRangeFor = (exp: ExperienceItem) =>
  `${formatDate(exp.startDate)} – ${exp.isCurrent ? "Present" : formatDate(exp.endDate)}`;

function ExperienceHeader({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`grid gap-6 border-b border-black/10 pb-8 dark:border-white/10 ${compact ? "mb-8" : "mb-12 lg:grid-cols-[1fr_auto] lg:items-end"}`}>
      <div>
        <div className="mb-4 flex items-center gap-2 text-sm text-accent">
          <HiBriefcase className="h-4 w-4" />
          <span>Work experience</span>
        </div>
        <h1 className={`${compact ? "text-4xl" : "text-4xl sm:text-5xl xl:text-6xl"} max-w-4xl text-balance font-bold tracking-[-0.04em] text-foreground`}>
          Where I&apos;ve worked.
        </h1>
        {!compact ? (
          <p className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
            {experienceData.description}
          </p>
        ) : null}
      </div>
      <Link
        href="/new-work"
        className="inline-flex w-fit items-center gap-2 rounded-full border border-black/15 px-5 py-3 text-sm font-semibold text-foreground transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-accent/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent dark:border-white/15"
      >
        My projects <ArrowUpRight className="h-4 w-4" />
      </Link>
    </div>
  );
}

function TechChips({
  items,
  color,
  interactive,
  onTechFocus,
}: {
  items: NonNullable<ExperienceItem["techStack"]>;
  color: string;
  interactive: boolean;
  onTechFocus?: (index: number | null) => void;
}) {
  const primary = items.slice(0, 6);
  const remaining = items.slice(6);

  const renderChip = (tech: (typeof items)[number], index: number) => (
    <span
      key={tech.title}
      className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-[background-color,border-color,transform] duration-200 hover:-translate-y-0.5"
      style={{
        backgroundColor: `${color}12`,
        borderColor: `${color}38`,
        color,
      }}
      onPointerEnter={interactive && index < CUBE_TECH_SLOTS ? () => onTechFocus?.(index) : undefined}
      onPointerLeave={interactive && index < CUBE_TECH_SLOTS ? () => onTechFocus?.(null) : undefined}
    >
      <tech.icon className="h-3.5 w-3.5" />
      {tech.title}
    </span>
  );

  return (
    <div className="mt-6">
      <p className="mb-3 text-xs font-semibold text-muted-foreground">Technology used</p>
      <div className="flex flex-wrap gap-2">{primary.map(renderChip)}</div>
      {remaining.length > 0 ? (
        <details className="mt-3">
          <summary className="w-fit cursor-pointer rounded-lg px-1 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent">
            {remaining.length} more tools
          </summary>
          <div className="mt-3 flex flex-wrap gap-2">
            {remaining.map((tech, index) => renderChip(tech, primary.length + index))}
          </div>
        </details>
      ) : null}
    </div>
  );
}

function ExperienceCard({
  exp,
  color,
  active = false,
  onTechFocus,
}: {
  exp: ExperienceItem;
  color: string;
  active?: boolean;
  onTechFocus?: (index: number | null) => void;
}) {
  const duration = calcDuration(
    exp.startDate,
    exp.isCurrent ? new Date() : exp.endDate,
  );
  const primaryPoints = exp.description.slice(0, 3);
  const remainingPoints = exp.description.slice(3);

  const renderPoint = (point: string) => (
    <li key={point} className="flex items-start gap-3 text-sm leading-7 text-muted-foreground sm:text-base">
      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />
      <span>{point}</span>
    </li>
  );

  return (
    <motion.article
      layout
      className="relative overflow-hidden rounded-3xl border bg-white/50 p-5 backdrop-blur-lg transition-[border-color,box-shadow,background-color] duration-500 dark:bg-white/[0.035] sm:p-7"
      style={{
        borderColor: active ? `${color}A8` : "rgba(127,127,127,.18)",
        boxShadow: active ? `0 22px 60px -42px ${color}` : "none",
        backgroundImage: active
          ? `radial-gradient(circle at 100% 0%, ${color}16, transparent 38%)`
          : undefined,
      }}
      aria-current={active ? "step" : undefined}
    >
      <div className="flex flex-col gap-5">
        <div className="flex items-start gap-4">
          <div
            className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl border bg-background/80"
            style={{ borderColor: `${color}45` }}
          >
            {exp.imgUrl ? (
              <Image
                src={exp.imgUrl}
                alt={`${exp.company} logo`}
                width={56}
                height={56}
                className="h-full w-full object-contain p-1.5"
              />
            ) : (
              <Briefcase className="h-6 w-6" style={{ color }} />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="text-lg font-bold tracking-[-0.02em] text-foreground sm:text-xl">
                  {exp.title}
                </h2>
                {exp.linkedin ? (
                  <Link
                    href={exp.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-sm font-semibold transition-opacity hover:opacity-70"
                    style={{ color }}
                  >
                    {exp.company} <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                ) : (
                  <p className="mt-1 text-sm font-semibold" style={{ color }}>
                    {exp.company}
                  </p>
                )}
              </div>
              {exp.isCurrent ? (
                <span
                  className="w-fit rounded-full border px-2.5 py-1 text-[11px] font-semibold"
                  style={{ borderColor: `${color}70`, background: `${color}15`, color }}
                >
                  Current
                </span>
              ) : null}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
              <span>{dateRangeFor(exp)}</span>
              {duration ? (
                <span className="inline-flex items-center gap-1.5">
                  <HiCalendarDays className="h-3.5 w-3.5" /> {duration}
                </span>
              ) : null}
            </div>
            {exp.isCurrent && exp.companyUrl ? (
              <Link
                href={exp.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-1 text-xs font-semibold transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent"
                style={{ color }}
              >
                See me on the team page <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            ) : null}
          </div>
        </div>

        <ul className="flex flex-col gap-3">{primaryPoints.map(renderPoint)}</ul>
        {remainingPoints.length > 0 ? (
          <details>
            <summary className="w-fit cursor-pointer rounded-lg px-1 py-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent">
              More contributions
            </summary>
            <ul className="mt-3 flex flex-col gap-3">{remainingPoints.map(renderPoint)}</ul>
          </details>
        ) : null}

        {exp.techStack?.length ? (
          <TechChips
            items={exp.techStack}
            color={color}
            interactive={active}
            onTechFocus={onTechFocus}
          />
        ) : null}
      </div>
    </motion.article>
  );
}

const ExperienceSection = ({ mode = "half" }: { mode?: TMode }) => {
  const prefersReducedMotion = useReducedMotion();
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [highlightedTechIndex, setHighlightedTechIndex] = useState<number | null>(null);
  const activeCardIndexRef = useRef(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollProgressRef = useRef(0);

  const sortedItems = [...experienceData.items].sort(
    (a, b) => b.startDate.getTime() - a.startDate.getTime(),
  );
  const visibleItems = mode === "half" ? sortedItems.slice(0, 2) : sortedItems;
  const colorsArray = visibleItems.map(
    (_, index) => EXPERIENCE_ACCENTS[index % EXPERIENCE_ACCENTS.length],
  );
  const activeItem = visibleItems[activeCardIndex] ?? visibleItems[0];

  const scrollToExperience = useCallback((index: number) => {
    cardRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  useEffect(() => {
    if (mode !== "full") return;
    let animationFrame = 0;

    const updateActiveCard = () => {
      animationFrame = 0;
      const viewportAnchor = window.innerHeight * 0.48;
      let nearestIndex = 0;
      let nearestDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const distance = Math.abs(center - viewportAnchor);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      if (nearestIndex !== activeCardIndexRef.current) {
        activeCardIndexRef.current = nearestIndex;
        setActiveCardIndex(nearestIndex);
        setHighlightedTechIndex(null);
      }

      const activeCard = cardRefs.current[nearestIndex];
      if (activeCard) {
        const rect = activeCard.getBoundingClientRect();
        scrollProgressRef.current = Math.max(
          -1,
          Math.min(1, (viewportAnchor - (rect.top + rect.height / 2)) / Math.max(rect.height, 1)),
        );
      }
    };

    const requestUpdate = () => {
      if (animationFrame) return;
      animationFrame = window.requestAnimationFrame(updateActiveCard);
    };

    updateActiveCard();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, [mode, visibleItems.length]);

  if (mode === "half") {
    return (
      <section id="experience">
        <ExperienceHeader compact />
        <div className="grid gap-5 lg:grid-cols-2">
          {visibleItems.map((exp, index) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              color={colorsArray[index]}
            />
          ))}
        </div>
        {experienceData.items.length > 2 ? (
          <Link
            href="/new-experience"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:bg-accent/10 dark:border-white/15"
          >
            View more experience <ArrowUpRight className="h-4 w-4" />
          </Link>
        ) : null}
      </section>
    );
  }

  return (
    <section id="experience" className="pb-28">
      <ExperienceHeader />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(300px,0.78fr)_minmax(0,1.22fr)] xl:gap-14">
        <aside className="lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-3xl border border-black/10 bg-white/40 p-4 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03] sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Active workspace</p>
                <p className="mt-1 text-sm font-bold text-foreground">{activeItem.title}</p>
                <p className="mt-1 text-xs" style={{ color: colorsArray[activeCardIndex] }}>
                  {activeItem.company} · {dateRangeFor(activeItem)}
                </p>
              </div>
              <span
                className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ background: colorsArray[activeCardIndex] }}
                aria-hidden="true"
              />
            </div>

            <TechShowcasePanel
              activeIndex={activeCardIndex}
              activeItem={activeItem}
              colors={colorsArray}
              scrollProgressRef={scrollProgressRef}
              highlightedTechIndex={highlightedTechIndex}
              onTechHover={setHighlightedTechIndex}
              className="mt-2 h-72 w-full sm:h-88 lg:h-96"
            />

            <p className="text-center text-[11px] text-muted-foreground">
              Drag the cube or use the arrow keys. Hover its technology faces to connect them to the active role.
            </p>

            <nav aria-label="Experience roles" className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {visibleItems.map((exp, index) => {
                const active = index === activeCardIndex;
                const color = colorsArray[index];
                return (
                  <button
                    key={exp.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => scrollToExperience(index)}
                    className="flex min-h-14 items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    style={{
                      borderColor: active ? `${color}A0` : "rgba(127,127,127,.18)",
                      background: active ? `${color}12` : "transparent",
                    }}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-bold text-foreground">{exp.company}</span>
                      <span className="mt-1 block truncate text-[11px] text-muted-foreground">{exp.title}</span>
                    </span>
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: color, opacity: active ? 1 : 0.35 }} />
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <div className="flex flex-col gap-6">
          {visibleItems.map((exp, index) => (
            <motion.section
              key={exp.id}
              ref={(element) => {
                cardRefs.current[index] = element;
              }}
              className="scroll-mt-28"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <ExperienceCard
                exp={exp}
                color={colorsArray[index]}
                active={index === activeCardIndex}
                onTechFocus={setHighlightedTechIndex}
              />
            </motion.section>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="sr-only">
        {`${activeItem.company}, ${activeItem.title}`}
      </div>
    </section>
  );
};

export default ExperienceSection;
