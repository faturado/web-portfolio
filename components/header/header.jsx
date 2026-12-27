"use client";

import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { personalInfo } from "@/app/personal-info/personal-info";

const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef(null);
  const MenuIcon = menuOpen ? X : Menu;

  function closeOnEscape(event) {
    if (event.key === "Escape" && menuOpen) {
      setMenuOpen(false);
      menuToggle.current?.focus();
    }
  }

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-neutral-950/95 text-white"
      onKeyDown={closeOnEscape}
    >
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a
          href="#home"
          aria-label={`${personalInfo.name}, home`}
          onClick={() => setMenuOpen(false)}
          className="text-lg font-bold text-red-400 hover:text-red-300"
        >
          {personalInfo.initial}
        </a>
        <button
          ref={menuToggle}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="portfolio-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          className="inline-flex min-h-11 items-center gap-2 rounded-md px-2 text-sm hover:text-red-300 md:hidden"
        >
          <MenuIcon size={20} aria-hidden="true" />
          Menu
        </button>
        <nav
          id="portfolio-navigation"
          aria-label="Portfolio"
          className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-white/10 bg-neutral-950 px-6 py-2 md:static md:flex md:flex-row md:gap-6 md:border-0 md:bg-transparent md:p-0`}
        >
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center text-sm font-medium hover:text-red-300"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
