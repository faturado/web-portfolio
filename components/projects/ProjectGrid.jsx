"use client";

import { useEffect, useRef } from "react";
import styles from "./Projects.module.css";

export default function ProjectGrid({ children }) {
  const pressedCard = useRef(null);
  const releaseTimer = useRef(null);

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

  return (
    <ul
      className={styles.grid}
      onPointerDown={pressCard}
      onPointerUp={releaseCard}
      onPointerCancel={cancelPress}
    >
      {children}
    </ul>
  );
}
