"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  mode?: "view" | "load";
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "article";
};

/**
 * Ports the source page's `data-reveal` scroll-in system to React: "view" reveals when the
 * element crosses into the viewport (IntersectionObserver, threshold 0.18, rootMargin
 * "0px 0px -8% 0px"), "load" reveals immediately via a double rAF so the opening transition
 * still runs instead of the element just appearing pre-rendered.
 */
export function Reveal({
  children,
  mode = "view",
  delay = 0,
  y = 24,
  className,
  as: Tag = "div",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    // globals.css already forces `[data-reveal]{opacity:1}` under prefers-reduced-motion,
    // regardless of `data-reveal-visible` — so it's enough to just skip the animation setup.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (mode === "load") {
      let raf1 = 0;
      let raf2 = 0;
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setVisible(true));
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [mode]);

  const style = {
    "--reveal-delay": `${delay}s`,
    "--reveal-y": `${y}px`,
  } as CSSProperties;

  return (
    <Tag
      ref={ref as never}
      data-reveal={mode}
      data-reveal-visible={visible ? "true" : undefined}
      style={style}
      className={className}
    >
      {children}
    </Tag>
  );
}
