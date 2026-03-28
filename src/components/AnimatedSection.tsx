"use client";

import { ReactNode, useEffect, useRef } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
        } else {
          el.classList.remove("in-view");
        }
      },
      { threshold: 0.15, rootMargin: "-30px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const directionMap = {
    up: "animate-slide-up",
    down: "animate-slide-down",
    left: "animate-slide-left",
    right: "animate-slide-right",
  };

  return (
    <div
      ref={ref}
      className={`${directionMap[direction]} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
