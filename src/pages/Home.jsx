import { Link } from "react-router-dom";
import Ticker from "../components/Ticker";
import SectionHead from "../components/SectionHead";
import Stat from "../components/Stat";
import Testimonials from "../components/Testimonials";
import { OPERATIONS } from "../data";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" aria-hidden="true" />
        <div className="hero__overlay" aria-hidden="true" />
        <div className="container hero__inner">
          <p className="eyebrow eyebrow--light reveal">Integrated Poultry &amp; Feed Enterprise &middot; Est. 2008</p>
          <h1 className="hero__title reveal">
            Quality Feed.<br />Quality Eggs.<br /><span className="text-red">Everyday Excellence.</span>
          </h1>
          <p className="hero__lead reveal">
            Shell &amp; Feathers Nig. Ltd is an end-to-end agribusiness — milling premium poultry feed
            and producing fresh, traceable eggs from farm to market across Plateau State and beyond.
          </p>
          <div className="hero__actions reveal">
            <Link className="btn btn--red" to="/products">Explore Our Products</Link>
            <Link className="btn btn--ghost" to="/contact">Talk to Us</Link>
          </div>

          <ul className="hero__stats reveal" aria-label="Company at a glance">
            <li><Stat value={2008} label="Established" /></li>
            <li><Stat value={300} suffix="+" label="Crates of eggs daily" /></li>
            <li><Stat value={4} label="Feed grades milled" /></li>
            <li><Stat text="RC 7142058" label="CAC registered" /></li>
          </ul>
        </div>
      </section>

      <Ticker />

      {/* ABOUT TEASER */}
      <section className="section">
        <div className="container about">
          <div className="about__media reveal">
            <img src="/images/office.jpg" alt="Shell & Feathers branded office interior" loading="lazy" />
            <div className="about__badge">
              <span className="about__badge-num">15+</span>
              <span className="about__badge-label">Years of<br />agribusiness</span>
            </div>
          </div>
          <div className="about__body">
            <p className="eyebrow reveal">Who We Are</p>
            <h2 className="section__title reveal">An integrated, closed-loop agribusiness</h2>
            <p className="lead reveal">
              Shell &amp; Feathers specialises in the end-to-end production of high-quality poultry
              and animal feeds — from raw-material sourcing to egg and meat production.
            </p>
            <p className="reveal">
              Operating state-of-the-art milling facilities and commercial poultry farms, we deliver a
              cost-effective, sustainable and traceable protein solution to the market.
            </p>
            <blockquote className="callout reveal">
              Through a closed-loop system, from feed to egg production, we guarantee unmatched freshness,
              strict biosecurity and cost-efficient operations.
            </blockquote>
            <Link className="btn btn--outline btn--sm reveal" to="/about">More about us</Link>
          </div>
        </div>
      </section>

      {/* OPERATIONS */}
      <section className="section section--tint">
        <div className="container">
          <SectionHead
            eyebrow="What We Do"
            title="Core business operations"
            intro="Four tightly-linked capabilities that carry a single egg — and every bag of feed — from raw material to market."
          />
          <div className="op-grid">
            {OPERATIONS.map((o) => (
              <article className="op-card reveal" key={o.n}>
                <div className="op-card__num">{o.n}</div>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITY BAND */}
      <section className="facility">
        <div className="facility__bg" aria-hidden="true" />
        <div className="facility__overlay" aria-hidden="true" />
        <div className="container facility__inner">
          <p className="eyebrow eyebrow--light reveal">Built For Scale</p>
          <h2 className="facility__title reveal">Engineered for freshness, from mill to market</h2>
          <p className="facility__lead reveal">
            State-of-the-art milling, climate-controlled biosecure housing and a tightly managed supply
            chain let us deliver quality at volume — every single day.
          </p>
          <div className="facility__stats reveal">
            <div><Stat value={300} suffix="+" label="Crates packed daily" /></div>
            <div><Stat value={4} label="Feed grades" /></div>
            <div><Stat value={2} label="Sites: farm & mill" /></div>
            <div><Stat value={100} suffix="%" label="Traceable supply" /></div>
          </div>
        </div>
      </section>

      {/* PRODUCTS TEASER */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Our Products"
            title="Premium feed, graded by growth stage"
            intro="Every ration is milled for a specific stage of the bird's life — precise protein and calcium for real results."
          />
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
                <li>Starter, grower, layer &amp; broiler grades</li>
                <li>Farm-fresh eggs supplied in bulk, daily</li>
              </ul>
              <Link className="btn btn--red btn--sm" to="/products">View all products</Link>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* CTA */}
      <section className="section section--tint">
        <div className="container">
          <div className="cta-band reveal">
            <h2>Let's talk feed &amp; eggs</h2>
            <p>Ready to order, partner or just ask a question? We'd love to hear from you.</p>
            <Link className="btn" to="/contact">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
