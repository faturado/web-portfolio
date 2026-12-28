"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./Projects.module.css";

export default function ProjectGrid({ children }) {
  const pressedCard = useRef(null);
  const releaseTimer = useRef(null);
  const viewer = useRef(null);
  const opener = useRef(null);
  const [screenshot, setScreenshot] = useState(null);

  useEffect(() => () => clearTimeout(releaseTimer.current), []);

  useEffect(() => {
    if (screenshot && !viewer.current.open) viewer.current.showModal();
  }, [screenshot]);

  function clearPress() {
    clearTimeout(releaseTimer.current);
    pressedCard.current?.removeAttribute("data-pressed");
    pressedCard.current = null;
  }

  function pressCard(event) {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    const card = event.target.closest("[data-project-card]");
    if (!card) return;

    clearPress();
    pressedCard.current = card;
    card.setAttribute("data-pressed", "");
  }

  function releaseCard(event) {
    if (event.pointerType === "touch" && event.isPrimary && pressedCard.current) {
      releaseTimer.current = setTimeout(clearPress, 120);
    }
  }

  function cancelPress(event) {
    if (event.pointerType === "touch" && event.isPrimary) clearPress();
  }

  function openScreenshot(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("[data-project-screenshot]");
    if (!link || typeof viewer.current?.showModal !== "function") return;

    event.preventDefault();
    clearPress();
    opener.current = link;
    setScreenshot({ name: link.dataset.projectScreenshot, url: link.getAttribute("href") });
  }

  function closeScreenshot() {
    setScreenshot(null);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
  }

  return (
    <>
      <ul
        className={styles.grid}
        onPointerDown={pressCard}
        onPointerUp={releaseCard}
        onPointerCancel={cancelPress}
        onClick={openScreenshot}
      >
        {children}
      </ul>

      <dialog
        ref={viewer}
        className={styles.viewer}
        aria-labelledby="project-screenshot-title"
        data-project-lightbox
        onClose={closeScreenshot}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        {screenshot && (
          <div className={styles.viewerPanel}>
            <div className={styles.viewerHeader}>
              <h3 id="project-screenshot-title">{screenshot.name}</h3>
              <form method="dialog">
                <button type="submit" className={styles.viewerClose} aria-label="Close screenshot">
                  <X size={22} aria-hidden="true" />
                </button>
              </form>
            </div>
            <div className={styles.viewerImage}>
              <Image
                src={screenshot.url}
                alt={`${screenshot.name} homepage screenshot`}
                fill
                unoptimized
                loading="eager"
              />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
