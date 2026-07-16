import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionHead from "../components/SectionHead";
import { SERVICES } from "../data";

export default function Services() {
  return (
    <>
      <PageHero
        title="Services"
        crumb="Services"
        image="/images/warehouse.jpg"
        lead="From flexible supply contracts to on-farm consulting, we partner with businesses and farmers across the value chain."
      />

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="How We Help"
            title="Services beyond the bag"
            intro="Everything you need from an integrated poultry and feed partner — under one roof."
          />
          <div className="svc-grid">
            {SERVICES.map((s) => (
              <article className="svc-card reveal" key={s.title}>
                <div className="svc-card__icon" aria-hidden="true">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
            <article className="svc-card svc-card--cta reveal">
              <h3>Need something tailored?</h3>
              <p>Tell us about your farm or business and we'll build a supply plan around it.</p>
              <Link className="btn btn--sm" to="/contact">Start a conversation</Link>
            </article>
          </div>
        </div>
      </section>

      {/* FACILITY BAND */}
      <section className="facility">
        <div className="facility__bg" aria-hidden="true" />
        <div className="facility__overlay" aria-hidden="true" />
        <div className="container facility__inner">
          <p className="eyebrow eyebrow--light reveal">Why Shell &amp; Feathers</p>
          <h2 className="facility__title reveal">One partner, the whole value chain</h2>
          <p className="facility__lead reveal">
            Because we control everything from milling to grading, you get consistency, traceability and a
            single point of contact — whether you need feed, eggs, fertiliser or expertise.
          </p>
          <div className="facility__stats reveal">
            <div><strong className="stat__num">Weekly</strong><span>&amp; monthly contracts</span></div>
            <div><strong className="stat__num">On-site</strong><span>farm consulting</span></div>
            <div><strong className="stat__num">Bulk</strong><span>supply capacity</span></div>
            <div><strong className="stat__num">Export</strong><span>ready</span></div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="cta-band reveal">
            <h2>Let's build a supply plan</h2>
            <p>Weekly deliveries, a one-off bulk order or a consulting visit — we'll tailor it to you.</p>
            <Link className="btn" to="/contact">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
