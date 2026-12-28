import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./Projects.module.css";

const fitView = { scale: 1, x: 0, y: 0 };
const maxScale = 4;
const zoomStep = 0.5;
const panKeys = {
  ArrowLeft: [40, 0],
  ArrowRight: [-40, 0],
  ArrowUp: [0, 40],
  ArrowDown: [0, -40],
};

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function pinchGeometry([first, second], stage) {
  const bounds = stage.getBoundingClientRect();
  return {
    x: (first.x + second.x - bounds.left - bounds.right) / 2,
    y: (first.y + second.y - bounds.top - bounds.bottom) / 2,
    distance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)),
  };
}

export default function ZoomableScreenshot({ screenshot, onSwipe }) {
  const stage = useRef(null);
  const image = useRef(null);
  const pointers = useRef(new Map());
  const gesture = useRef(null);
  const currentView = useRef(fitView);
  const [view, setView] = useState(fitView);

  const applyView = useCallback(({ scale, x, y }) => {
    if (!stage.current || !image.current) return;
    const { clientWidth: width, clientHeight: height } = stage.current;
    const imageWidth = image.current.naturalWidth || width;
    const imageHeight = image.current.naturalHeight || height;
    const fit = Math.min(width / imageWidth, height / imageHeight);
    const limitX = Math.max(0, (imageWidth * fit * scale - width) / 2);
    const limitY = Math.max(0, (imageHeight * fit * scale - height) / 2);
    const next = { scale, x: clamp(x, -limitX, limitX), y: clamp(y, -limitY, limitY) };
    currentView.current = next;
    setView(next);
  }, []);

  useEffect(() => {
    const observer = new ResizeObserver(() => applyView(currentView.current));
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, [applyView]);

  function changeZoom(amount) {
    const { scale, x, y } = currentView.current;
    const nextScale = clamp(scale + amount, 1, maxScale);
    const ratio = nextScale / scale;
    applyView({ scale: nextScale, x: x * ratio, y: y * ratio });
  }

  function startGesture(allowSwipe) {
    const points = [...pointers.current.values()];
    const origin = currentView.current;
    if (points.length >= 2) {
      gesture.current = { type: "pinch", start: pinchGeometry(points, stage.current), origin };
    } else if (points.length === 1 && (origin.scale > 1 || allowSwipe)) {
      gesture.current = { type: origin.scale > 1 ? "pan" : "swipe", start: points[0], origin };
    } else {
      gesture.current = null;
    }
  }

  function handlePointerDown(event) {
    if (event.pointerType !== "touch" && (event.button !== 0 || currentView.current.scale === 1)) return;
    const firstTouch = event.pointerType === "touch" && pointers.current.size === 0;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    startGesture(firstTouch);
  }

  function handlePointerMove(event) {
    if (!pointers.current.has(event.pointerId)) return;
    const point = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, point);
    const active = gesture.current;
    if (!active) return;
    const { origin, start, type } = active;

    if (type === "pinch") {
      const pinch = pinchGeometry([...pointers.current.values()], stage.current);
      const scale = clamp(origin.scale * pinch.distance / start.distance, 1, maxScale);
      const ratio = scale / origin.scale;
      applyView({
        scale,
        x: pinch.x - (start.x - origin.x) * ratio,
        y: pinch.y - (start.y - origin.y) * ratio,
      });
    } else if (type === "pan") {
      applyView({ scale: origin.scale, x: origin.x + point.x - start.x, y: origin.y + point.y - start.y });
    }
  }

  function finishGesture(event) {
    if (!pointers.current.delete(event.pointerId)) return;
    const active = gesture.current;
    startGesture(false);
    if (event.type !== "pointerup" || active?.type !== "swipe") return;

    const x = event.clientX - active.start.x;
    const y = event.clientY - active.start.y;
    if (Math.abs(x) >= 45 && Math.abs(x) > Math.abs(y) * 1.3) onSwipe(x < 0 ? 1 : -1);
  }

  function handlePanKey(event) {
    const offset = panKeys[event.key];
    const { scale, x, y } = currentView.current;
    if (!offset || scale === 1 || event.altKey || event.ctrlKey || event.metaKey) return;

    event.preventDefault();
    event.stopPropagation();
    applyView({ scale, x: x + offset[0], y: y + offset[1] });
  }

  return (
    <>
      <div
        ref={stage}
        className={styles.viewerImage}
        data-zoomed={view.scale > 1}
        tabIndex={0}
        role="region"
        aria-label={view.scale > 1 ? "Zoomed screenshot. Use the arrow keys to pan." : "Screenshot"}
        onKeyDown={handlePanKey}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishGesture}
        onPointerCancel={finishGesture}
        onLostPointerCapture={finishGesture}
      >
        <Image
          ref={image}
          src={screenshot.url}
          alt={`${screenshot.name} homepage screenshot`}
          fill
          unoptimized
          loading="eager"
          draggable={false}
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
          onLoad={() => applyView(currentView.current)}
        />
      </div>
      <div className={styles.viewerZoom} role="group" aria-label="Screenshot zoom">
        <button
          type="button" className={styles.viewerClose} aria-label="Zoom out"
          disabled={view.scale <= 1} onClick={() => changeZoom(-zoomStep)}
        >
          <Minus size={18} aria-hidden="true" />
        </button>
        <button
          type="button" className={styles.viewerStep} aria-label="Reset zoom"
          onClick={() => applyView(fitView)}
        >
          {Math.round(view.scale * 100)}%
        </button>
        <button
          type="button" className={styles.viewerClose} aria-label="Zoom in"
          disabled={view.scale >= maxScale} onClick={() => changeZoom(zoomStep)}
        >
          <Plus size={18} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
