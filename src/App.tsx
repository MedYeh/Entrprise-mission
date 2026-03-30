import { useState, useCallback, useEffect, useRef } from "react";
import { allSlides } from "./slides/AllSlides";

export function App() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const touchDelta = useRef(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const total = allSlides.length;

  const goTo = useCallback(
    (index: number, dir: "left" | "right") => {
      if (isAnimating || index < 0 || index >= total || index === current) return;
      setDirection(dir);
      setIsAnimating(true);
      setCurrent(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating, current, total]
  );

  const next = useCallback(() => goTo(current + 1, "right"), [goTo, current]);
  const prev = useCallback(() => goTo(current - 1, "left"), [goTo, current]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  // Touch handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    touchDelta.current = 0;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.touches[0].clientX - touchStart.current.x;
    touchDelta.current = dx;
    setDragOffset(dx);
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setDragOffset(0);
    if (Math.abs(touchDelta.current) > 50) {
      if (touchDelta.current < 0) next();
      else prev();
    }
    touchStart.current = null;
    touchDelta.current = 0;
  };

  // Mouse drag handling
  const mouseStart = useRef<number | null>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    mouseStart.current = e.clientX;
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (mouseStart.current === null) return;
    const dx = e.clientX - mouseStart.current;
    touchDelta.current = dx;
    setDragOffset(dx);
  };

  const handleMouseUp = () => {
    if (mouseStart.current === null) return;
    setIsDragging(false);
    setDragOffset(0);
    if (Math.abs(touchDelta.current) > 50) {
      if (touchDelta.current < 0) next();
      else prev();
    }
    mouseStart.current = null;
    touchDelta.current = 0;
  };

  const handleMouseLeave = () => {
    if (mouseStart.current !== null) {
      handleMouseUp();
    }
  };

  const CurrentSlide = allSlides[current];

  // Clamp drag for edge slides
  const clampedDrag = isDragging
    ? current === 0 && dragOffset > 0
      ? dragOffset * 0.2
      : current === total - 1 && dragOffset < 0
      ? dragOffset * 0.2
      : dragOffset
    : 0;

  return (
    <div className="relative h-screen w-screen overflow-hidden select-none">
      {/* Professional gradient background for datashow */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-700 via-slate-800 to-slate-700" />
      
      {/* Subtle professional pattern overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      
      {/* Soft light gradient from top */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-slate-900/30" />
      
      {/* Subtle corner accents */}
      <div className="pointer-events-none absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-cyan-500/5 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-blue-500/5 to-transparent" />

      {/* Main slide area */}
      <div
        className="h-full w-full cursor-grab active:cursor-grabbing"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        <div
          key={current}
          className="h-full w-full"
          style={{
            transform: isDragging
              ? `translateX(${clampedDrag}px)`
              : undefined,
            transition: isDragging ? "none" : "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            animation: !isDragging && isAnimating
              ? direction === "right"
                ? "slideFromRight 0.45s cubic-bezier(0.16, 1, 0.3, 1) both"
                : "slideFromLeft 0.45s cubic-bezier(0.16, 1, 0.3, 1) both"
              : undefined,
          }}
        >
          <CurrentSlide />
        </div>
      </div>

      {/* Bottom navigation bar */}
      <div className="absolute bottom-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-5 bg-gradient-to-t from-black/20 to-transparent">
        {/* Prev button */}
        <button
          onClick={prev}
          disabled={current === 0}
          className="flex h-12 w-12 items-center justify-center rounded-full glass text-white/60 hover:text-white hover:bg-white/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Progress dots */}
        <div className="flex items-center gap-1.5">
          {allSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > current ? "right" : "left")}
              className="group relative flex items-center justify-center p-1.5"
            >
              <div
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "h-2.5 w-8 bg-gradient-to-r from-cyan-400 to-blue-500 shadow-lg shadow-cyan-500/30"
                    : "h-2.5 w-2.5 bg-white/25 group-hover:bg-white/50"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Next button */}
        <button
          onClick={next}
          disabled={current === total - 1}
          className="flex h-12 w-12 items-center justify-center rounded-full glass text-white/60 hover:text-white hover:bg-white/10 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Top progress bar */}
      <div className="absolute top-0 left-0 right-0 z-50 h-1 bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-500 ease-out shadow-lg shadow-cyan-500/20"
          style={{ width: `${((current + 1) / total) * 100}%` }}
        />
      </div>

      {/* Keyboard hint (desktop) */}
      <div className="absolute bottom-3 right-4 hidden sm:flex items-center gap-1 text-white/10 text-[10px]">
        <kbd className="px-1.5 py-0.5 rounded border border-white/10 bg-white/5 font-mono">←</kbd>
        <kbd className="px-1.5 py-0.5 rounded border border-white/10 bg-white/5 font-mono">→</kbd>
      </div>

      {/* Inline animation keyframes */}
      <style>{`
        @keyframes slideFromRight {
          from { opacity: 0; transform: translateX(80px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideFromLeft {
          from { opacity: 0; transform: translateX(-80px); }
          to { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
