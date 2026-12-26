"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useHydrated } from "@/hooks/useHydrated";

// Progressively enhanced scroll reveal. Until this component mounts, the
// section renders fully visible; the hidden start state is only applied
// after hydration, and only under no-preference motion (see CSS), so a
// no-JS visit or reduced-motion user never sees blank content.
export default function RevealSection({
  id,
  className,
  initClassName,
  visibleClassName,
  children,
}: {
  id: string;
  className?: string;
  initClassName: string;
  visibleClassName: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const ready = useHydrated();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const stateClass = visible
    ? visibleClassName
    : ready
      ? initClassName
      : undefined;

  return (
    <section ref={ref} id={id} className={[className, stateClass].filter(Boolean).join(" ")}>
      {children}
    </section>
  );
}
