import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Carousel({ children }) {
  const scrollRef = useRef(null);
  const trackRef = useRef(null);
  const rafRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [thumbWidth, setThumbWidth] = useState(0);
  const [trackWidth, setTrackWidth] = useState(0);

  const measure = () => {
    const el = scrollRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const ratio = el.clientWidth / el.scrollWidth;
    setThumbWidth(Math.max(ratio * track.clientWidth, 40));
    setTrackWidth(track.clientWidth);
  };

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [children]);

  const handleScroll = () => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      const el = scrollRef.current;
      if (el) {
        const max = el.scrollWidth - el.clientWidth;
        setProgress(max > 0 ? el.scrollLeft / max : 0);
      }
      rafRef.current = null;
    });
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollNext = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: el.clientWidth * 0.8, behavior: "smooth" });
  };

  const scrollPrev = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: -el.clientWidth * 0.8, behavior: "smooth" });
  };

  const handleTrackClick = (e) => {
    const el = scrollRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const rect = track.getBoundingClientRect();
    const clickRatio = (e.clientX - rect.left) / rect.width;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: clickRatio * max, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth snap-x px-6"
      >
        {children}
      </div>

      <button
        onClick={scrollPrev}
        aria-label="Previous"
        className="hidden sm:flex absolute top-1/2 left-4 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-md items-center justify-center hover:bg-gray-50 transition-colors"
      >
        <ChevronLeft size={20} className="text-ink" />
      </button>

      <button
        onClick={scrollNext}
        aria-label="Next"
        className="hidden sm:flex absolute top-1/2 right-4 -translate-y-1/2 w-12 h-12 rounded-full bg-white shadow-md items-center justify-center hover:bg-gray-50 transition-colors"
      >
        <ChevronRight size={20} className="text-ink" />
      </button>

      <div className="max-w-[1400px] mx-auto px-6 mt-6">
        <div
          ref={trackRef}
          onClick={handleTrackClick}
          className="h-[3px] bg-gray-200 w-full relative cursor-pointer py-2 -my-2"
        >
          <div className="h-[3px] bg-gray-200 w-full absolute top-1/2 -translate-y-1/2" />
          <div
            className="h-[3px] bg-ink absolute top-1/2 -translate-y-1/2 left-0 will-change-transform pointer-events-none"
            style={{
              width: `${thumbWidth}px`,
              transform: `translateX(${progress * (trackWidth - thumbWidth)}px)`,
            }}
          />
        </div>
      </div>
    </div>
  );
}