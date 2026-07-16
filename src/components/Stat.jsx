import { useEffect, useRef, useState } from "react";

// Animated count-up stat. Pass either `value` (number) + optional `suffix`,
// or `text` for a non-numeric stat (e.g. "RC 7142058").
export default function Stat({ value, suffix = "", text, label, numClass = "stat__num" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(text != null ? text : "0" + suffix);
  const done = useRef(false);

  useEffect(() => {
    if (text != null) return; // static, no animation
    const el = ref.current;
    if (!el) return;

    const isYear = value > 1900;
    const finish = () => setDisplay((isYear ? value : value.toLocaleString()) + suffix);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { finish(); return; }

    const animate = () => {
      if (done.current) return;
      done.current = true;
      // rAF is paused while the tab is hidden — just show the final value.
      if (document.hidden) { finish(); return; }
      const dur = 1400;
      let start = null;
      const step = (ts) => {
        if (start == null) start = ts;
        const p = Math.min((ts - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(eased * value);
        setDisplay((isYear ? val : val.toLocaleString()) + suffix);
        if (p < 1) requestAnimationFrame(step);
        else finish();
      };
      requestAnimationFrame(step);
    };

    const inView = () => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && r.bottom > 0;
    };

    // Above the fold on load → animate straight away (no observer needed).
    if (!("IntersectionObserver" in window) || inView()) {
      animate();
      return;
    }
    // Otherwise animate the first time it scrolls into view.
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            io.disconnect();
            animate();
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value, suffix, text]);

  return (
    <>
      <strong ref={ref} className={text != null ? `${numClass} stat__num--text` : numClass}>
        {display}
      </strong>
      <span>{label}</span>
    </>
  );
}
