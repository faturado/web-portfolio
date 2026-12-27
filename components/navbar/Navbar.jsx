"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { personalInfo } from "@/app/personal-info/personal-info";
import styles from "./Navbar.module.css";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Me" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const header = useRef(null);
  const toggle = useRef(null);
  const ToggleIcon = menuOpen ? X : Menu;

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id)).filter(Boolean).reverse();
    const lastSection = sections[0];
    const desktop = window.matchMedia("(min-width: 46rem)");
    let frame;

    function updateActiveSection() {
      const headerBottom = header.current?.getBoundingClientRect().bottom ?? 0;
      const threshold = Math.max(headerBottom + 24, window.innerHeight * 0.35);
      const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      const visibleSection = sections.find((section) => section.getBoundingClientRect().top <= threshold);
      setActiveSection((atEnd ? lastSection : visibleSection)?.id ?? "home");
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    }

    function closeOnDesktop(event) {
      if (event.matches) setMenuOpen(false);
    }

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    desktop.addEventListener("change", closeOnDesktop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    function closeOnOutsidePress(event) {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, [menuOpen]);

  function handleEscape(event) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      toggle.current?.focus();
    }
  }

  return (
    <header ref={header} className={styles.header} onKeyDown={handleEscape}>
      <a href="#home" aria-label={`${personalInfo.name}, home`} className={styles.brand} onClick={() => setMenuOpen(false)}>
        <span className={styles.mark} aria-hidden="true">{personalInfo.initial}</span>
        <span className={styles.brandName}>{personalInfo.name}</span>
      </a>

      <button
        type="button"
        className={styles.toggle}
        ref={toggle}
        aria-expanded={menuOpen}
        aria-controls="portfolio-menu"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <ToggleIcon size={20} aria-hidden="true" />
        Menu
      </button>

      <nav id="portfolio-menu" className={styles.navigation} data-open={menuOpen} aria-label="Portfolio">
        <ul>
          {links.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
