"use client";

import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import styles from "./ConnectedMascot.module.css";

type Point = [number, number, number?];

const outline: Point[] = [
  [180, 62, 7], [136, 76, 5], [100, 112, 5], [82, 168, 5],
  [91, 226, 5], [119, 264, 5], [151, 280, 5], [180, 286, 7],
  [209, 280, 5], [241, 264, 5], [269, 226, 5], [278, 168, 5],
  [260, 112, 5], [224, 76, 5],
];

const faceLines = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7],
  [7, 8], [8, 9], [9, 10], [10, 11], [11, 12], [12, 13], [13, 0],
  [1, 13], [2, 12], [3, 11], [4, 10], [5, 9], [6, 8],
  [1, 4], [4, 7], [7, 10], [10, 13], [2, 5], [5, 8], [8, 11],
] as const;

const featurePoints: Point[] = [
  [133, 148, 8], [227, 148, 8], [180, 181, 7],
  [180, 207, 5], [155, 224, 4], [205, 224, 4],
  [126, 111, 4], [148, 95, 4], [212, 95, 4], [234, 111, 4],
  [111, 185, 4], [249, 185, 4], [180, 252, 5],
];

const featureLines = [
  [[133, 148], [180, 181]], [[227, 148], [180, 181]],
  [[180, 181], [180, 207]], [[180, 207], [155, 224]],
  [[180, 207], [205, 224]], [[155, 224], [180, 252]],
  [[205, 224], [180, 252]], [[126, 111], [133, 148]],
  [[148, 95], [133, 148]], [[212, 95], [227, 148]],
  [[234, 111], [227, 148]], [[111, 185], [133, 148]],
  [[249, 185], [227, 148]],
] as const;

const stripes = [
  "M112 121 145 145", "M100 143 137 158", "M104 205 139 188",
  "M248 121 215 145", "M260 143 223 158", "M256 205 221 188",
] as const;

function Lines({ lines, className = "" }: { lines: readonly (readonly [number, number])[]; className?: string }) {
  return (
    <g className={className}>
      {lines.map(([from, to], index) => (
        <line
          key={index}
          x1={from < outline.length ? outline[from][0] : 0}
          y1={from < outline.length ? outline[from][1] : 0}
          x2={to < outline.length ? outline[to][0] : 0}
          y2={to < outline.length ? outline[to][1] : 0}
        />
      ))}
    </g>
  );
}

function TigerNetwork({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <svg className={styles.logoMark} viewBox="0 0 360 320" aria-hidden="true">
        <path className={styles.logoOutline} d="M108 78 102 37l42 39 36-28 36 28 42-39-6 41 33 73-25 86-80 31-80-31-25-86z" />
        <path className={styles.logoLine} d="m108 78 35 48m109-48-35 48M100 237l54-65m106 65-54-65M180 48v124m-47-24 47 18 47-18m-72 54 22-7 22 7m-22-7v22m-18 20 18 11 18-11" />
        <circle className={styles.logoNode} cx="133" cy="148" r="8" />
        <circle className={styles.logoNode} cx="227" cy="148" r="8" />
        <circle className={styles.logoNode} cx="180" cy="181" r="7" />
        <circle className={styles.logoNode} cx="180" cy="207" r="4" />
      </svg>
    );
  }

  return (
    <svg className={styles.network} viewBox="0 0 360 360" role="img" aria-label="A connected-node tiger face">
      <g className={styles.ring}>
        <circle cx="180" cy="180" r="125" />
        <circle cx="180" cy="180" r="138" />
        <path d="M180 25v18M180 317v18M25 180h18M317 180h18" />
      </g>
      <g className={styles.face} transform="translate(var(--tiger-x, 0px) var(--tiger-y, 0px))">
        <path className={styles.ear} d="M136 76 102 37l-2 75m124-36 34-39 2 75" />
        <Lines lines={faceLines} />
        <g className={styles.secondaryLines}>
          {featureLines.map(([from, to], index) => (
            <line key={index} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]} />
          ))}
        </g>
        <g className={styles.stripes}>
          {stripes.map((path) => <path key={path} d={path} />)}
        </g>
        <path className={styles.expression} d="m113 137 20 11 20-11m54 0 20 11 20-11m-55 44-5 7-5-7m-24 39q24 18 48 0" />
        <g className={styles.nodes}>
          {outline.map(([x, y, radius = 5], index) => <circle key={`o-${index}`} cx={x} cy={y} r={radius} />)}
          {featurePoints.map(([x, y, radius = 5], index) => <circle key={`f-${index}`} cx={x} cy={y} r={radius} />)}
        </g>
        <g className={styles.eyeFill}>
          <circle cx="133" cy="148" r="3" />
          <circle cx="227" cy="148" r="3" />
        </g>
      </g>
    </svg>
  );
}

export function TigerMark() {
  return <TigerNetwork compact />;
}

export default function ConnectedMascot() {
  const stage = useRef<HTMLDivElement>(null);

  const followPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2));
    stage.current?.style.setProperty("--tiger-x", `${x * 16}px`);
    stage.current?.style.setProperty("--tiger-y", `${y * -12}px`);
  };

  const resetPointer = () => {
    stage.current?.style.setProperty("--tiger-x", "0px");
    stage.current?.style.setProperty("--tiger-y", "0px");
  };

  return (
    <div className={styles.wrapper}>
      <div
        ref={stage}
        className={styles.stage}
        onPointerMove={followPointer}
        onPointerLeave={resetPointer}
        onPointerCancel={resetPointer}
        aria-label="Interactive connected-node tiger. Move your pointer to change its depth."
      >
        <TigerNetwork />
        <span className={styles.caption}>SYSTEM // TIGER MARK</span>
        <span className={`${styles.readout} ${styles.readoutLeft}`}>IDENTITY // PXY-01</span>
        <span className={`${styles.readout} ${styles.readoutRight}`}>STATUS // ATTENTIVE</span>
        <span className={`${styles.readout} ${styles.readoutBottom}`}>PROTOCOL // BUILT WITH INTENT</span>
      </div>
      <p className={styles.hint}>Move your pointer to inspect the mark</p>
    </div>
  );
}
