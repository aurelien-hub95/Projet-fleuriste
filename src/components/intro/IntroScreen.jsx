import { useEffect, useState } from "react";

const PETALS = [0, 72, 144, 216, 288];

export default function IntroScreen({ onFinish }) {
  const [phase, setPhase] = useState("start");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("petals"), 150);
    const t2 = setTimeout(() => setPhase("text"), 1200);
    const t3 = setTimeout(() => setPhase("fade"), 2900);
    const t4 = setTimeout(() => {
      setPhase("done");
      onFinish?.();
    }, 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onFinish]);

  if (phase === "done") return null;

  const bloomed = phase === "petals" || phase === "text" || phase === "fade";
  const textShown = phase === "text" || phase === "fade";

  return (
    <div
      className={`fixed inset-0 z-[100] bg-cream flex flex-col items-center justify-center text-center transition-opacity duration-500 ${
        phase === "fade" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <svg width="80" height="80" viewBox="0 0 80 80" className="mb-6">
        <g transform="translate(40 40)">
          {PETALS.map((angle, i) => (
            <ellipse
              key={angle}
              cx="0"
              cy="-14"
              rx="9"
              ry="15"
              fill="none"
              stroke="#1A202C"
              strokeWidth="1.4"
              transform={`rotate(${angle}) scale(${bloomed ? 1 : 0.05})`}
              style={{
                transformOrigin: "0px 0px",
                transition: `transform 850ms cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 90}ms, opacity 500ms ease ${i * 90}ms`,
                opacity: bloomed ? 1 : 0,
              }}
            />
          ))}
          <circle
            cx="0"
            cy="0"
            r="4"
            fill="#1A202C"
            style={{
              opacity: bloomed ? 1 : 0,
              transition: "opacity 400ms ease 250ms",
            }}
          />
        </g>
      </svg>

      <p
        className={`font-script text-2xl text-ink mb-1 w-full transition-all duration-700 ${
          textShown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        — depuis 2026 —
      </p>

      <h1
        className={`font-serif text-ink text-3xl sm:text-5xl tracking-[0.1em] w-full transition-all duration-700 delay-150 ${
          textShown ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        Fleuriste France
      </h1>
    </div>
  );
}