"use client";

import { RefObject, useEffect } from "react";
import gsap from "gsap";

import { motionConfig } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function useScrollReveal(ref: RefObject<HTMLElement>) {
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!ref.current) {
      return;
    }

    const section = ref.current;
    const animatedElements = Array.from(section.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!animatedElements.length) {
      return;
    }

    if (prefersReducedMotion) {
      gsap.set(animatedElements, { opacity: 1, y: 0, filter: "blur(0px)" });
      return;
    }

    gsap.set(animatedElements, { opacity: 0, y: 32, filter: `blur(${motionConfig.blurStart}px)` });

    const reveal = () => {
      gsap.to(animatedElements, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: motionConfig.sectionDuration,
        ease: motionConfig.easing,
        stagger: 0.12,
        overwrite: "auto"
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry?.isIntersecting) {
          reveal();
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -12% 0px"
      }
    );

    observer.observe(section);

    const failSafeTimeoutId = window.setTimeout(() => {
      reveal();
      observer.disconnect();
    }, 2500);

    return () => {
      window.clearTimeout(failSafeTimeoutId);
      observer.disconnect();
    };
  }, [prefersReducedMotion, ref]);
}
