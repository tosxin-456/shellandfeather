import { useState } from "react";
import PageHero from "../components/PageHero";
import SectionHead from "../components/SectionHead";
import Lightbox from "../components/Lightbox";
import { GALLERY } from "../data";

export default function Gallery() {
  const [index, setIndex] = useState(null);
  const open = index !== null;
  const nav = (dir) => setIndex((i) => (i + dir + GALLERY.length) % GALLERY.length);

  return (
    <>
      <PageHero
        title="Gallery"
        crumb="Gallery"
        image="/images/farm-2.jpg"
        lead="A look inside our farms, feed mill, warehouse and daily egg production."
      />

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Inside Shell & Feathers" title="From our farms & facilities" />
          <div className="gallery">
            {GALLERY.map((g, i) => (
              <button
                key={i}
                className={`gallery__item reveal ${g.cls || ""}`}
                onClick={() => setIndex(i)}
                aria-label={`View: ${g.caption}`}
              >
                <img src={g.src} alt={g.caption} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {open && (
        <Lightbox images={GALLERY} index={index} onClose={() => setIndex(null)} onNav={nav} />
      )}
    </>
  );
}
