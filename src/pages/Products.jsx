import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import SectionHead from "../components/SectionHead";
import { FEEDS } from "../data";

export default function Products() {
  return (
    <>
      <PageHero
        title="Products"
        crumb="Products"
        image="/images/feed-bag-2.jpg"
        lead="Premium poultry feed milled by growth stage, plus farm-fresh eggs supplied in bulk every day."
      />

      <section className="section">
        <div className="container">
          {/* Flagship */}
          <div className="flagship reveal">
            <div className="flagship__media">
              <img src="/images/feed-bag.jpg" alt="Shell & Feathers 50kg poultry feed bag" loading="lazy" />
            </div>
            <div className="flagship__body">
              <span className="tag">Flagship Product</span>
              <h3>Shell &amp; Feathers Poultry Feed — 50&nbsp;kg</h3>
              <p>
                Quality feed, healthy birds, profitable farms. Our signature 50kg rations are milled from
                carefully sourced raw materials and balanced for consistent performance flock after flock.
              </p>
              <ul className="ticks">
                <li>Consistent, traceable quality in every bag</li>
                <li>Formulated for optimal bird health &amp; maximum yield</li>
                <li>Available for starter, grower, layer &amp; broiler stages</li>
              </ul>
              <Link className="btn btn--red btn--sm" to="/contact">Request pricing</Link>
            </div>
          </div>

          {/* Feed grades */}
          <SectionHead
            eyebrow="Feed Range"
            title="Graded for every stage"
            intro="Precise protein and calcium tuned to each phase of the bird's life."
          />
          <div className="prod-grid">
            {FEEDS.map((f) => (
              <article className="prod-card reveal" key={f.title}>
                <div className="prod-card__top">
                  <span className="prod-card__spec">{f.spec}</span>
                  <span className="prod-card__spec-label">{f.specLabel}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <div className="prod-card__meta">
                  <span>{f.meta[0]}</span>
                  <span>{f.meta[1]}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Eggs */}
          <div className="eggs-strip reveal">
            <div className="eggs-strip__media">
              <img src="/images/eggs-crates.jpg" alt="Crates of fresh eggs — around 300 daily" loading="lazy" />
            </div>
            <div className="eggs-strip__body">
              <span className="tag tag--light">Fresh Produce</span>
              <h3>Farm-Fresh Eggs, Graded Daily</h3>
              <p>
                Around <strong>300+ crates every day</strong> — sorted, washed, graded and packaged to
                food-safety standards, then delivered fresh to retailers, bakeries, hotels and markets.
              </p>
              <Link className="btn btn--dark btn--sm" to="/contact">Order in bulk</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="cta-band reveal">
            <h2>Need a bulk quote?</h2>
            <p>Tell us your volumes and stage requirements — we'll put together the right feed program for you.</p>
            <Link className="btn" to="/contact">Request pricing</Link>
          </div>
        </div>
      </section>
    </>
  );
}
