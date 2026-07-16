export default function SectionHead({ eyebrow, title, intro, light = false }) {
  return (
    <div className="section__head center">
      {eyebrow && <p className={`eyebrow${light ? " eyebrow--light" : ""} reveal`}>{eyebrow}</p>}
      <h2 className={`section__title${light ? " section__title--light" : ""} reveal`}>{title}</h2>
      {intro && <p className={`section__intro${light ? " section__intro--light" : ""} reveal`}>{intro}</p>}
    </div>
  );
}
