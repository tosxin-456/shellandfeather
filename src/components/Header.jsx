import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { NAV } from "../data";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.pageYOffset > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="container header-inner">
        <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="Shell and Feathers home">
          <img className="brand__mark" src="/images/logo.png" alt="Shell & Feathers rooster logo" width="264" height="401" />
          <span className="brand__text">
            <span className="brand__name">Shell &amp; Feathers</span>
            <span className="brand__sub">Nig. Ltd</span>
          </span>
        </Link>

        <nav className={`nav${open ? " open" : ""}`} aria-label="Primary">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link className="btn btn--sm btn--red header-cta" to="/contact">Get a Quote</Link>

        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
