"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PropertyCardRevealProps {
  children: ReactNode;
  delay: number;
  className?: string;
}

export function PropertyCardReveal({
  children,
  delay,
  className,
}: PropertyCardRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      !("IntersectionObserver" in window) ||
      typeof element.animate !== "function" ||
      reducedMotion
    ) {
      return;
    }

    const card = element;
    let animation: Animation | undefined;

    function hideCard() {
      animation?.cancel();
      animation = undefined;
      card.style.opacity = "0";
      card.style.transform = "translateY(30px) scale(0.98)";
    }

    function revealCard() {
      animation?.cancel();
      card.style.opacity = "";
      card.style.transform = "";
      animation = card.animate(
        [
          { opacity: 0, transform: "translateY(30px) scale(0.98)" },
          { opacity: 1, transform: "translateY(0) scale(1)" },
        ],
        {
          duration: 1000,
          delay,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        }
      );
    }

    hideCard();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          revealCard();
        } else {
          hideCard();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(card);

    return () => {
      observer.disconnect();
      animation?.cancel();
      card.style.opacity = "";
      card.style.transform = "";
    };
  }, [delay]);

  return (
    <div ref={ref} className={cn("h-full", className)} data-card-reveal="">
      {children}
    </div>
  );
}
