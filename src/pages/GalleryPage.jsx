import { useEffect, useState } from "react";
import { CLUB_DATA } from "../data/clubData";
import { useLanguage } from "../context/LanguageContext";

const GALLERY_CATEGORIES = [
  { value: "All", key: "galCatAll" },
  { value: "Workshops", key: "galCatWorkshops" },
  { value: "Competitions", key: "galCatCompetitions" },
  { value: "Community", key: "galCatCommunity" }
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);
  const { t, pick } = useLanguage();

  const filtered = CLUB_DATA.gallery.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>{t("galleryIntroTitle")}</h1>
          <p>{t("galleryIntroDesc")}</p>
        </div>
      </section>

      <div className="toolbar">
        <div className="filter-group">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              className={`filter-btn ${activeCategory === cat.value ? "active" : ""}`}
              onClick={() => setActiveCategory(cat.value)}
            >
              {t(cat.key)}
            </button>
          ))}
        </div>
      </div>

      <div className="gallery-mosaic">
        {filtered.map((item, idx) => (
          <article className={`card gallery-card ${idx === 0 ? "featured" : ""}`} key={item.title}>
            <div className="gallery-thumb" onClick={() => setSelectedItem(item)}>
              <img className="gallery-img" src={item.image} alt={pick(item, "title")} />
            </div>
            <div className="card-meta">
              <span className="badge">{pick(item, "category")}</span>
              <span>{pick(item, "date")}</span>
            </div>
            <h3>{pick(item, "title")}</h3>
            <p>{pick(item, "caption")}</p>
          </article>
        ))}
      </div>

      {selectedItem && (
        <div
          className="modal open"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modalTitle"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedItem(null);
          }}
        >
          <div className="modal-content">
            <button
              type="button"
              className="modal-close"
              aria-label="Close modal"
              onClick={() => setSelectedItem(null)}
            >
              &times;
            </button>
            <img className="gallery-modal-img" src={selectedItem.image} alt={pick(selectedItem, "title")} />
            <h3 id="modalTitle" style={{ marginBottom: "8px" }}>{pick(selectedItem, "title")}</h3>
            <p style={{ color: "var(--text-muted)" }}>
              {pick(selectedItem, "date")} — {pick(selectedItem, "caption")}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
