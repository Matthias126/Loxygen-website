import { useEffect, useRef } from "react";

const DURATION_MS = 1500;

// Counts the number in `value` up from 0 the first time it scrolls into view.
// Text around the number stays fixed, so "5/5" counts 0/5 → 5/5. The server
// renders the final value, so crawlers, screen readers and visitors without
// JavaScript or with reduced motion always see the real figure. The count is
// written straight to the DOM so it doesn't re-render React on every frame.
export default function CountUp({ value, className = "" }) {
  const match = /^(\D*)(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[2]) : null;
  const numberRef = useRef(null);

  useEffect(() => {
    const el = numberRef.current;
    if (target === null || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    el.textContent = "0";
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / DURATION_MS, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = String(Math.round(eased * target));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = String(target);
    };
  }, [target]);

  if (!match) return <span className={className}>{value}</span>;

  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {match[1]}
        <span ref={numberRef}>{target}</span>
        {match[3]}
      </span>
    </span>
  );
}
