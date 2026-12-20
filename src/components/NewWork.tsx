"use client";

import Image from "next/image";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import { FeaturedOrder, ProjectData } from "@/constants";
import type { TProject } from "@/types";
import styles from "./NewWork.module.css";

type World = {
  label: string;
  position: string;
  motif: string;
  light: { background: string; foreground: string; muted: string; panel: string };
  dark: { background: string; foreground: string; muted: string; panel: string };
  accent: string;
  accentInk: string;
};

const WORLDS: Record<number, World> = {
  2: {
    label: "Archive chamber",
    position: "Document storage",
    motif: "archive",
    light: { background: "#ede8f3", foreground: "#190d23", muted: "#665a6e", panel: "#fbf8ff" },
    dark: { background: "#160c1e", foreground: "#faf6ff", muted: "#b9a9c5", panel: "#24132f" },
    accent: "#7428a8",
    accentInk: "#ffffff",
  },
  4: {
    label: "Career signal",
    position: "Applied AI",
    motif: "signal",
    light: { background: "#e8eef2", foreground: "#071014", muted: "#51616a", panel: "#f8fbfd" },
    dark: { background: "#05090b", foreground: "#eef8fc", muted: "#8ea2ab", panel: "#0c1418" },
    accent: "#1686c9",
    accentInk: "#031016",
  },
  5: {
    label: "Image vault",
    position: "Cloud storage",
    motif: "vault",
    light: { background: "#e8edff", foreground: "#07102a", muted: "#536080", panel: "#f8faff" },
    dark: { background: "#080b14", foreground: "#f2f5ff", muted: "#98a5c5", panel: "#101729" },
    accent: "#244fea",
    accentInk: "#ffffff",
  },
  8: {
    label: "Collaborative studio",
    position: "Remote collaboration",
    motif: "studio",
    light: { background: "#e3eee7", foreground: "#10231a", muted: "#566b60", panel: "#f4faf6" },
    dark: { background: "#111a15", foreground: "#eff8f2", muted: "#94aa9d", panel: "#1b2820" },
    accent: "#009e62",
    accentInk: "#03150d",
  },
  7: {
    label: "Digital notebook",
    position: "Collaborative workspace",
    motif: "notebook",
    light: { background: "#efeee9", foreground: "#171715", muted: "#66645d", panel: "#fbfaf7" },
    dark: { background: "#10100f", foreground: "#f4f3ef", muted: "#aaa89f", panel: "#1d1d1a" },
    accent: "#6f716d",
    accentInk: "#ffffff",
  },
  6: {
    label: "Prompt console",
    position: "Generative interface",
    motif: "console",
    light: { background: "#ebe9e4", foreground: "#211d1a", muted: "#6e655f", panel: "#f8f6f1" },
    dark: { background: "#24272e", foreground: "#f6f1e9", muted: "#b9b0a6", panel: "#30343e" },
    accent: "#df633e",
    accentInk: "#1c0b06",
  },
  1: {
    label: "Prompt library",
    position: "Community platform",
    motif: "library",
    light: { background: "#eee8e7", foreground: "#251112", muted: "#755e5f", panel: "#fbf7f6" },
    dark: { background: "#130f10", foreground: "#fff4f2", muted: "#b9a09d", panel: "#221719" },
    accent: "#ce3538",
    accentInk: "#220607",
  },
};

const sanitizeUrl = (url: string) => {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : null;
  } catch {
    return null;
  }
};

function ProjectVisual({ project, world, priority }: { project: TProject; world: World; priority: boolean }) {
  return (
    <div className={`${styles.visual} ${styles[world.motif]}`}>
      <div className={styles.visualBackdrop} aria-hidden="true" />
      <motion.figure
        className={styles.screen}
        initial={{ clipPath: "inset(10% 10% 10% 10%)", opacity: 0.72 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
        viewport={{ once: true, amount: 0.28 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src={project.imgUrl}
          alt={`${project.title} product interface`}
          fill
          priority={priority}
          sizes="(min-width: 960px) 62vw, 94vw"
          className={styles.screenImage}
        />
      </motion.figure>
      <div className={styles.visualMark} aria-hidden="true" />
    </div>
  );
}

function ProjectWorld({ project, index }: { project: TProject; index: number }) {
  const world = WORLDS[project.id];
  const previewUrl = sanitizeUrl(project.previewUrl);
  const gitUrl = sanitizeUrl(project.gitUrl);
  const style = {
    "--world-bg": world.light.background,
    "--world-fg": world.light.foreground,
    "--world-muted": world.light.muted,
    "--world-panel": world.light.panel,
    "--world-bg-dark": world.dark.background,
    "--world-fg-dark": world.dark.foreground,
    "--world-muted-dark": world.dark.muted,
    "--world-panel-dark": world.dark.panel,
    "--world-accent": world.accent,
    "--world-accent-ink": world.accentInk,
  } as React.CSSProperties;

  return (
    <article id={`project-${project.id}`} className={styles.world} style={style}>
      <div className={`${styles.worldInner} ${index % 2 ? styles.reverse : ""}`}>
        <div className={styles.projectCopy}>
          <h2>{project.title}</h2>
          <p className={styles.position}>{world.label} · {world.position}</p>
          <p className={styles.description}>{project.description}</p>

          <dl className={styles.stackLedger}>
            <dt>Stack</dt>
            <dd>{Object.keys(project.techStack).join(" · ")}</dd>
          </dl>

          {previewUrl || gitUrl ? (
            <div className={styles.actions}>
              {previewUrl ? (
                <a href={previewUrl} target="_blank" rel="noreferrer">
                  Open live project <ArrowUpRight aria-hidden="true" />
                </a>
              ) : null}
              {gitUrl ? (
                <a href={gitUrl} target="_blank" rel="noreferrer" className={styles.secondaryAction}>
                  <Github aria-hidden="true" /> Source code
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <ProjectVisual project={project} world={world} priority={index < 2} />
      </div>
    </article>
  );
}

export default function NewWork() {
  const projects = useMemo(
    () =>
      FeaturedOrder.map((id) => ProjectData.find((project) => project.id === id)).filter(
        (project): project is TProject => Boolean(project),
      ),
    [],
  );
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={styles.heroStatement}
        >
          <div className={styles.heroMeta} aria-hidden="true">
            <span>PROJECT ARCHIVE</span>
            <span>7 WORLDS / FULL STACK</span>
          </div>
          <h1>Seven products. Each with its own world.</h1>
          <p>
            A field guide to the products I have built across storage, applied AI,
            collaboration, and creative tools. Different surfaces, same ownership
            from interface to infrastructure.
          </p>
          <a href="#project-2" className={styles.enterLink}>
            Browse the archive <ArrowDown aria-hidden="true" />
          </a>
        </motion.div>

        <nav aria-label="Project index" className={styles.projectIndex}>
          {projects.map((project) => {
            const world = WORLDS[project.id];
            return (
              <a
                key={project.id}
                href={`#project-${project.id}`}
                style={{ "--index-accent": world.accent } as React.CSSProperties}
              >
                <span>{project.title}</span>
                <span>{world.position}</span>
              </a>
            );
          })}
        </nav>
      </header>

      <main>
        {projects.map((project, index) => (
          <ProjectWorld key={project.id} project={project} index={index} />
        ))}
      </main>

      <footer className={styles.close}>
        <p>Built across the whole stack.</p>
        <a href="/contact">Start a conversation <ArrowUpRight aria-hidden="true" /></a>
      </footer>
    </div>
  );
}
