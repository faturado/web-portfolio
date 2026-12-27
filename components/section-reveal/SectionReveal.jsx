"use client";

import { useEffect, useRef } from "react";
import styles from "./SectionReveal.module.css";

export default function SectionReveal({ children }) {
  const root = useRef(null);

  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;

        target.classList.add(styles.revealed);
        observer.unobserve(target);
      }
    });

    root.current.querySelectorAll("[data-section-reveal]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return <div ref={root} className="relative z-10">{children}</div>;
}
