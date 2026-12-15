import { useState } from "react";
import { CLUB_DATA } from "../data/clubData";

const NEWS_CATEGORIES = ["All", "Announcement", "Achievement", "Recap"];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = CLUB_DATA.news.filter(
    (n) => activeCategory === "All" || n.category === activeCategory
  );

  const [leadStory, ...restStories] = filtered;

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>News &amp; Announcements</h1>
          <p>Stay up to date with workshop openings, student competition wins, and campus updates.</p>
        </div>
      </section>

      <div className="toolbar">
        <div className="filter-group">
          {NEWS_CATEGORIES.map((cat) => (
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

      {leadStory && (
        <article className="news-lead">
          <div className="card-meta" style={{ marginBottom: "10px" }}>
            <span className="badge">Featured • {leadStory.category}</span>
            <span>{leadStory.date}</span>
          </div>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "8px" }}>{leadStory.title}</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "8px" }}>{leadStory.summary}</p>
          <p style={{ fontSize: "0.95rem" }}>{leadStory.content}</p>
        </article>
      )}

      <div className="grid-3">
        {restStories.map((n) => (
          <article className="card" key={n.id}>
            <div className="card-meta">
              <span className="badge badge-teal">{n.category}</span>
              <span>{n.date}</span>
            </div>
            <h3>{n.title}</h3>
            <p>{n.summary}</p>
            <p style={{ fontSize: "0.88rem", color: "var(--text)" }}>{n.content}</p>
          </article>
        ))}
      </div>
    </>
  );
}
