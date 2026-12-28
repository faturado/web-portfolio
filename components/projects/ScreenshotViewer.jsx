import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import styles from "./Projects.module.css";

export default function ScreenshotViewer({ dialog, screenshots, currentIndex, setCurrentIndex, onClose }) {
  const swipe = useRef(null);
  const screenshot = screenshots[currentIndex];
  const count = screenshots.length;

  useEffect(() => {
    if (screenshot && !dialog.current.open) dialog.current.showModal();
  }, [dialog, screenshot]);

  function move(offset) {
    if (count < 2) return;
    setCurrentIndex((index) => index === null ? null : (index + offset + count) % count);
  }

  function handleArrowKey(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || count < 2) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  function startSwipe(event) {
    swipe.current = event.pointerType === "touch" && event.isPrimary
      ? { id: event.pointerId, x: event.clientX, y: event.clientY }
      : null;
  }

  function finishSwipe(event) {
    const start = swipe.current;
    swipe.current = null;
    if (!start || start.id !== event.pointerId) return;

    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    if (Math.abs(x) >= 45 && Math.abs(x) > Math.abs(y) * 1.3) {
      move(x < 0 ? 1 : -1);
    }
  }

  return (
    <dialog
      ref={dialog}
      className={styles.viewer}
      aria-labelledby="project-screenshot-title"
      data-project-lightbox
      onClose={() => {
        swipe.current = null;
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={handleArrowKey}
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
          <div
            className={styles.viewerImage}
            onPointerDown={startSwipe}
            onPointerUp={finishSwipe}
            onPointerCancel={() => { swipe.current = null; }}
          >
            <Image
              src={screenshot.url}
              alt={`${screenshot.name} homepage screenshot`}
              fill
              unoptimized
              loading="eager"
              draggable={false}
            />
          </div>
          {count > 1 && (
            <div className={styles.viewerControls}>
              <button type="button" className={styles.viewerStep} onClick={() => move(-1)}>
                <ChevronLeft size={18} aria-hidden="true" /> Previous
              </button>
              <p className={styles.viewerCount} role="status" aria-atomic="true">
                <span className="sr-only">{screenshot.name}, screenshot </span>
                {currentIndex + 1}
                <span aria-hidden="true"> / </span>
                <span className="sr-only"> of </span>
                {count}
              </p>
              <button type="button" className={styles.viewerStep} onClick={() => move(1)}>
                Next <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
