import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import SectionHead from "./SectionHead";
import { TESTIMONIALS } from "../data";

// NOTE: Replace the placeholder reviews in src/data.js (TESTIMONIALS)
// with real customer name / review / company when available.
export default function Testimonials() {
  const [i, setI] = useState(0);
  const timer = useRef(null);
  const n = TESTIMONIALS.length;

  const start = () => {
    stop();
    timer.current = setInterval(() => setI((v) => (v + 1) % n), 6000);
  };
  const stop = () => timer.current && clearInterval(timer.current);

  useEffect(() => {
    start();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="section">
      <div className="container">
        <SectionHead eyebrow="Testimonials" title="Trusted by farmers & businesses" />
        <div className="testi" onMouseEnter={stop} onMouseLeave={start}>
          <div className="testi__track" style={{ transform: `translateX(-${i * 100}%)` }}>
            {TESTIMONIALS.map((t, k) => (
              <figure className="testi__slide" key={k}>
                <div className="testi__stars" aria-hidden="true">★★★★★</div>
                <blockquote>{t.text}</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="testi__dots" role="tablist" aria-label="Testimonials">
            {TESTIMONIALS.map((_, k) => (
              <button
                key={k}
                className={k === i ? "active" : ""}
                aria-label={`Testimonial ${k + 1}`}
                onClick={() => { setI(k); start(); }}
              />
            ))}
          </div>
        </div>
        <p className="testi__note">
          Are you a customer? <Link to="/contact">Share your experience →</Link>
        </p>
      </div>
    </section>
  );
}
