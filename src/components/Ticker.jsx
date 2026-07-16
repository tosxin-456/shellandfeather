const ITEMS = [
  "Feed Formulation", "Egg Production", "Quality & Grading", "Agro-Distribution",
  "Bulk Egg Supply", "Organic Fertiliser", "Nutrition Consulting", "Export",
];

export default function Ticker() {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {loop.map((t, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: "1.4rem" }}>
            {t}
            <i>&bull;</i>
          </span>
        ))}
      </div>
    </div>
  );
}
