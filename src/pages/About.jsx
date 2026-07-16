import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

export default function About() {
  return (
    <>
      <PageHero
        title="About Shell & Feathers"
        crumb="About"
        image="/images/office.jpg"
        lead="An integrated, closed-loop agribusiness milling premium poultry feed and producing fresh, traceable eggs — proudly based in Jos, Plateau State since 2008."
      />

      {/* COMPANY */}
      <section className="section">
        <div className="container about">
          <div className="about__media reveal">
            <img src="/images/warehouse.jpg" alt="Shell & Feathers feed warehouse and milling facility" loading="lazy" />
            <div className="about__badge">
              <span className="about__badge-num">15+</span>
              <span className="about__badge-label">Years of<br />agribusiness</span>
            </div>
          </div>
          <div className="about__body">
            <p className="eyebrow reveal">Our Story</p>
            <h2 className="section__title reveal">From feed to egg, under one roof</h2>
            <p className="lead reveal">
              Shell &amp; Feathers is an integrated agricultural enterprise specialising in the end-to-end
              production of high-quality poultry and animal feeds.
            </p>
            <p className="reveal">
              Operating state-of-the-art milling facilities and commercial poultry farms, we produce premium
              feed rations tailored for optimal bird health and maximum yield. By tightly managing the supply
              chain — from raw-material sourcing to egg and meat production — we deliver a cost-effective,
              sustainable and traceable protein solution to the market.
            </p>
            <blockquote className="callout reveal">
              Through a closed-loop system, from feed to egg production, Shell &amp; Feathers guarantees
              unmatched freshness, strict biosecurity and cost-efficient operations — delivering affordable,
              highly nutritious protein directly to consumers.
            </blockquote>
          </div>
        </div>
      </section>

      {/* MISSION / VISION */}
      <section className="section section--tint">
        <div className="container">
          <div className="mv-grid" style={{ marginTop: 0 }}>
            <div className="mv-card reveal">
              <div className="mv-card__icon" aria-hidden="true">◎</div>
              <h3>Our Mission</h3>
              <p>
                To drive sustainable agribusiness by producing nutrient-dense layer feeds and fresh eggs,
                empowering local farmers and ensuring long-term food security through innovative farming.
              </p>
            </div>
            <div className="mv-card reveal">
              <div className="mv-card__icon" aria-hidden="true">✦</div>
              <h3>Our Vision</h3>
              <p>
                To be the region's most trusted leader in agribusiness — recognised for setting the gold
                standard in premium poultry feed and high-quality egg production.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section">
        <div className="container founder">
          <div className="founder__media reveal">
            <div className="founder__frame" aria-hidden="true" />
            <img src="/images/founder.jpg" alt="Founder & CEO of Shell & Feathers Nig. Ltd" loading="lazy" />
          </div>
          <div className="founder__body">
            <p className="eyebrow reveal">Meet the Founder</p>
            <h2 className="section__title reveal">The vision behind Shell &amp; Feathers</h2>
            <blockquote className="founder__quote reveal">
              “Every bag of feed and every crate of eggs carries our promise — freshness, quality and value
              you can trace all the way back to our farm.”
            </blockquote>
            <p className="reveal">
              Shell &amp; Feathers began with a simple conviction: that Nigerian farmers and families deserve
              premium, affordable protein produced to the highest standard. From a single vision in 2008, our
              founder has grown the company into an integrated, closed-loop agribusiness — milling
              nutrient-dense feed, running biosecure layer farms, and supplying fresh eggs across Plateau
              State and beyond.
            </p>
            {/* TODO: replace the title below with the founder's full name when available. */}
            <p className="founder__name reveal">Founder &amp; CEO</p>
            <p className="founder__role reveal">Shell &amp; Feathers Nig. Ltd</p>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section section--tint">
        <div className="container team">
          <div className="team__media reveal">
            <img src="/images/team.jpg" alt="The Shell and Feathers team on the farm" loading="lazy" />
          </div>
          <div className="team__body">
            <p className="eyebrow reveal">Our People</p>
            <h2 className="section__title reveal">The team behind every crate</h2>
            <p className="lead reveal">
              Shell &amp; Feathers is powered by a dedicated team of farmers, millers and specialists who live
              and breathe our standard of quality.
            </p>
            <p className="reveal">
              From the mill floor to the field, our people manage the entire journey — sourcing raw materials,
              formulating feed, caring for the flock, and grading every egg that leaves our facility.
            </p>
            <div className="team__values reveal">
              <span>Freshness</span>
              <span>Biosecurity</span>
              <span>Traceability</span>
              <span>Affordability</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta-band reveal">
            <h2>Partner with a business built on trust</h2>
            <p>Registered as Shell &amp; Feathers Nig. Ltd — CAC RC 7142058. Let's build something together.</p>
            <Link className="btn" to="/contact">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
