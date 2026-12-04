import { useEffect, useMemo, useRef, useState } from "react";
import "./CircularCarousel.css";

/**
 * 3D circular carousel.
 *
 * Props
 *  items        [{ src, alt, title, subtitle }]
 *  preset       "cylinder" (upright ring) | "tilted" (ring tipped toward the viewer)
 *  intro        "rise" | "fade" | "none"
 *  cardWidth    card width in px
 *  aspectRatio  width / height of each card (1 = square)
 *  speed        auto-rotation in degrees per second (0 = no auto-rotation)
 *  captions     show title + subtitle on each card
 *  gap          space between cards in px
 *
 * Drag, swipe, arrow keys and the buttons all rotate it. Auto-rotation pauses on
 * hover or focus and is off when the visitor prefers reduced motion.
 */
const PRESETS = {
  cylinder: { tilt: 0 },
  tilted: { tilt: -12 },
};

export default function CircularCarousel({
  items = [],
  preset = "cylinder",
  intro = "rise",
  cardWidth = 220,
  aspectRatio = 1,
  speed = 14,
  captions = false,
  gap = 90,
}) {
  const count = items.length;
  const step = count ? 360 / count : 0;
  const cardHeight = Math.round(cardWidth / aspectRatio);
  const { tilt } = PRESETS[preset] || PRESETS.cylinder;

  // Radius so neighbouring cards sit side by side with the chosen gap
  const radius = useMemo(() => {
    if (count < 2) return 0;
    return Math.round((cardWidth + gap) / (2 * Math.tan(Math.PI / count)));
  }, [count, cardWidth, gap]);

  const ringRef = useRef(null);
  const motion = useRef({ angle: 0, pending: 0, hover: false, dragging: false, lastX: 0 });
  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const reduceMotion = useRef(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const m = motion.current;

      const autoplay = speed > 0 && !reduceMotion.current && !pausedRef.current && !m.hover && !m.dragging;
      if (autoplay) m.angle += speed * dt;

      if (Math.abs(m.pending) > 0.05) {
        const d = m.pending * Math.min(1, dt * 8);
        m.angle += d;
        m.pending -= d;
      } else if (m.pending !== 0) {
        m.angle += m.pending;
        m.pending = 0;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-radius}px) rotateX(${tilt}deg) rotateY(${-m.angle}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed, radius, tilt]);

  const turn = (direction) => {
    motion.current.pending += direction * step;
  };

  const onPointerDown = (e) => {
    if (e.target.closest("button")) return;
    motion.current.dragging = true;
    motion.current.lastX = e.clientX;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    const m = motion.current;
    if (!m.dragging) return;
    m.angle -= (e.clientX - m.lastX) * 0.35;
    m.lastX = e.clientX;
  };
  const endDrag = () => {
    motion.current.dragging = false;
    setDragging(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); turn(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); turn(-1); }
  };

  if (!count) return null;

  return (
    <div
      className={`cc ${dragging ? "dragging" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured work"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") motion.current.hover = true; }}
      onPointerLeave={() => { motion.current.hover = false; }}
    >
      <div className="cc-ring" ref={ringRef}>
        {items.map((item, i) => (
          <figure
            key={item.src + i}
            className="cc-card"
            style={{
              width: cardWidth,
              height: cardHeight,
              marginLeft: -cardWidth / 2,
              marginTop: -cardHeight / 2,
              transform: `rotateY(${i * step}deg) translateZ(${radius}px)`,
            }}
          >
            <div
              className={`cc-inner ${intro !== "none" ? `intro-${intro}` : ""}`}
              style={{ animationDelay: `${i * 110}ms` }}
            >
              <img src={item.src} alt={item.alt || item.title || ""} draggable="false" />
              {captions && (item.title || item.subtitle) && (
                <figcaption>
                  {item.title && <strong>{item.title}</strong>}
                  {item.subtitle && <span>{item.subtitle}</span>}
                </figcaption>
              )}
            </div>
          </figure>
        ))}
      </div>

      <div className="cc-controls">
        <button type="button" onClick={() => turn(-1)} aria-label="Previous item">Previous</button>
        <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? "Play" : "Pause"}
        </button>
        <button type="button" onClick={() => turn(1)} aria-label="Next item">Next</button>
      </div>
    </div>
  );
}
