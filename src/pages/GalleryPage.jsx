import { useEffect, useState } from "react";
import { CLUB_DATA } from "../data/clubData";

const GALLERY_CATEGORIES = ["All", "Workshops", "Competitions", "Community"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);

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
          <h1>Activity Gallery</h1>
          <p>Highlights from our workshops, hackathons, and student community meetups. Click any card to preview.</p>
        </div>
      </section>

      <div className="toolbar">
        <div className="filter-group">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="gallery-mosaic">
        {filtered.map((item, idx) => (
          <article className={`card gallery-card ${idx === 0 ? "featured" : ""}`} key={item.title}>
            <div className="gallery-thumb" onClick={() => setSelectedItem(item)}>
              <img className="gallery-img" src={item.image} alt={item.title} />
            </div>
            <div className="card-meta">
              <span className="badge">{item.category}</span>
              <span>{item.date}</span>
            </div>
            <h3>{item.title}</h3>
            <p>{item.caption}</p>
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
            <img className="gallery-modal-img" src={selectedItem.image} alt={selectedItem.title} />
            <h3 id="modalTitle" style={{ marginBottom: "8px" }}>{selectedItem.title}</h3>
            <p style={{ color: "var(--text-muted)" }}>
              {selectedItem.date} — {selectedItem.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
