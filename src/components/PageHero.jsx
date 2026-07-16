import { Link } from "react-router-dom";

export default function PageHero({ title, lead, image, crumb }) {
  return (
    <section className="page-hero">
      <div className="page-hero__bg" style={{ backgroundImage: `url(${image})` }} aria-hidden="true" />
      <div className="page-hero__overlay" aria-hidden="true" />
      <div className="container page-hero__inner">
        <p className="crumbs reveal">
          <Link to="/">Home</Link> <span>/</span> {crumb || title}
        </p>
        <h1 className="page-hero__title reveal">{title}</h1>
        {lead && <p className="page-hero__lead reveal">{lead}</p>}
      </div>
    </section>
  );
}
