import { useEffect } from "react";

export default function Lightbox({ images, index, onClose, onNav }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose, onNav]);

  const img = images[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={onClose}>
      <button className="lightbox__close" aria-label="Close" onClick={onClose}>&times;</button>
      <button
        className="lightbox__nav lightbox__prev"
        aria-label="Previous"
        onClick={(e) => { e.stopPropagation(); onNav(-1); }}
      >
        &#10094;
      </button>
      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        <img src={img.src} alt={img.caption} />
        <figcaption>{img.caption}</figcaption>
      </figure>
      <button
        className="lightbox__nav lightbox__next"
        aria-label="Next"
        onClick={(e) => { e.stopPropagation(); onNav(1); }}
      >
        &#10095;
      </button>
    </div>
  );
}
