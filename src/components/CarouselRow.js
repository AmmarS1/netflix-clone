// src/components/CarouselRow.jsx
import React, { useRef, useState, useEffect } from "react";
import "../index.css";

/*
  CarouselRow
  Props:
    - title: string (row title)
    - items: array of { id, title, image } objects
    - cardWidth: optional number (px) to control poster width (default 180)
    - gap: optional number (px) between items (default 12)
*/

export default function CarouselRow({ title = "Row", items = [], cardWidth = 180, gap = 12 }) {
  // ref to the scroll container (the strip that contains poster cards)
  const stripRef = useRef(null);

  // index of the left-most visible card (logical; not required for scroll-based implementation but useful for indicators)
  const [index, setIndex] = useState(0);

  // number of visible items in the viewport, computed responsively
  const [visible, setVisible] = useState(5);

  // update `visible` based on current container width -> responsive behavior
  useEffect(() => {
    function calcVisible() {
      const width = window.innerWidth;
      // rough breakpoints similar to Netflix: show more cards on wider screens
      if (width >= 1400) setVisible(6);
      else if (width >= 1100) setVisible(5);
      else if (width >= 900) setVisible(4);
      else if (width >= 600) setVisible(3);
      else setVisible(2);
    }
    calcVisible();
    window.addEventListener("resize", calcVisible);
    return () => window.removeEventListener("resize", calcVisible);
  }, []);

  // Scroll the strip to the given item index (smooth)
  function scrollToIndex(targetIndex) {
    const strip = stripRef.current;
    if (!strip) return;
    // clamp index to legal range
    const maxIndex = Math.max(0, items.length - visible);
    const safeIndex = Math.min(Math.max(0, targetIndex), maxIndex);
    setIndex(safeIndex);

    // compute pixel offset: left offset of card = (cardWidth + gap) * safeIndex
    const offset = safeIndex * (cardWidth + gap);
    strip.scrollTo({ left: offset, behavior: "smooth" });
  }

  // handlers for chevrons
  function handlePrev() {
    scrollToIndex(index - visible);
  }
  function handleNext() {
    scrollToIndex(index + visible);
  }

  // Keyboard support: arrow keys to move by one "page"
  useEffect(() => {
    function onKey(e) {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, visible]); // re-register if visible or index changes

  // On manual scroll (user drags the row), keep `index` in sync (best-effort)
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    let rafId = null;

    function updateIndexOnScroll() {
      // compute approximate index based on current scrollLeft
      const scrollLeft = strip.scrollLeft;
      const approx = Math.round(scrollLeft / (cardWidth + gap));
      const maxIndex = Math.max(0, items.length - visible);
      const safe = Math.min(Math.max(0, approx), maxIndex);
      setIndex(safe);
      rafId = null;
    }

    function handleScroll() {
      if (rafId) return;
      rafId = requestAnimationFrame(updateIndexOnScroll);
    }

    strip.addEventListener("scroll", handleScroll);
    return () => {
      strip.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [cardWidth, gap, items.length, visible]);

  // small helper to render dot indicators for pages
  const pages = Math.max(1, Math.ceil(items.length / visible));

  return (
    <div className="carousel-row section" aria-label={title}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: 12 }}>
        <h3 style={{ margin: 0, flex: 1 }}>{title}</h3>

        {/* left arrow */}
        <button
          aria-label="Previous"
          className="carousel-btn"
          onClick={handlePrev}
          style={{ marginRight: 8 }}
          disabled={index === 0}
        >
          ‹
        </button>

        {/* right arrow */}
        <button
          aria-label="Next"
          className="carousel-btn"
          onClick={handleNext}
          disabled={index >= items.length - visible}
        >
          ›
        </button>
      </div>

      {/* strip that scrolls horizontally */}
      <div
        ref={stripRef}
        className="carousel-strip"
        style={{
          display: "flex",
          gap: `${gap}px`,
          overflowX: "auto",
          scrollBehavior: "smooth",
          paddingBottom: 8,
          // hide scrollbar visually but keep it usable
        }}
      >
        {items.map((it) => (
          <div
            key={it.id}
            className="card"
            style={{
              minWidth: `${cardWidth}px`,
              height: `${Math.round(cardWidth * 1.5)}px`, // 2:3 ratio -> height = width * 1.5
              borderRadius: 6,
              overflow: "hidden",
              position: "relative",
              background: "#111",
              flex: "0 0 auto",
            }}
            title={it.title}
          >
            <img
              src={it.image}
              alt={it.title}
              loading="lazy"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
            {/* subtle title overlay (hidden on small cards, but helps a11y) */}
            <div
              style={{
                position: "absolute",
                bottom: 8,
                left: 8,
                right: 8,
                color: "#fff",
                fontWeight: 700,
                textShadow: "0 2px 6px rgba(0,0,0,0.6)",
                fontSize: 13,
                display: "none", // turn off visual label; screen readers still see alt text
              }}
            >
              {it.title}
            </div>
          </div>
        ))}
      </div>

      {/* page indicators 
      <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
        {Array.from({ length: pages }).map((_, p) => (
          <button
            key={p}
            aria-label={`Page ${p + 1}`}
            onClick={() => scrollToIndex(p * visible)}
            className={`carousel-dot ${Math.floor(index / visible) === p ? "active" : ""}`}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              border: "none",
              background: Math.floor(index / visible) === p ? "#fff" : "rgba(255,255,255,0.25)",
              cursor: "pointer",
            }}
          />
        ))}
      </div>*/}
    </div>
  );
}
