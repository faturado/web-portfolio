import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect } from "react";
import ZoomableScreenshot from "./ZoomableScreenshot";
import styles from "./Projects.module.css";

export default function ScreenshotViewer({ dialog, screenshots, currentIndex, setCurrentIndex, onClose }) {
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

  return (
    <dialog
      ref={dialog}
      className={styles.viewer}
      aria-labelledby="project-screenshot-title"
      data-project-lightbox
      onClose={onClose}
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
          <ZoomableScreenshot key={screenshot.id} screenshot={screenshot} onSwipe={move} />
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
