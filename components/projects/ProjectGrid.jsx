"use client";

import { useEffect, useRef, useState } from "react";
import ScreenshotViewer from "./ScreenshotViewer";
import styles from "./Projects.module.css";

export default function ProjectGrid({ children, screenshots }) {
  const pressedCard = useRef(null);
  const releaseTimer = useRef(null);
  const viewer = useRef(null);
  const opener = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(null);

  useEffect(() => () => clearTimeout(releaseTimer.current), []);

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
    const index = screenshots.findIndex(({ id }) => id === link.dataset.projectScreenshot);
    if (index < 0) return;

    event.preventDefault();
    clearPress();
    opener.current = link;
    setCurrentIndex(index);
  }

  function closeScreenshot() {
    setCurrentIndex(null);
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

      <ScreenshotViewer
        dialog={viewer}
        screenshots={screenshots}
        currentIndex={currentIndex}
        setCurrentIndex={setCurrentIndex}
        onClose={closeScreenshot}
      />
    </>
  );
}
