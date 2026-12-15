import { useState } from "react";
import { CLUB_DATA } from "../data/clubData";
import { useLanguage } from "../context/LanguageContext";

const NEWS_CATEGORIES = [
  { value: "All", key: "newsCatAll" },
  { value: "Announcement", key: "newsCatAnnouncement" },
  { value: "Achievement", key: "newsCatAchievement" },
  { value: "Recap", key: "newsCatRecap" }
];

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { t, pick } = useLanguage();

  const filtered = CLUB_DATA.news.filter(
    (n) => activeCategory === "All" || n.category === activeCategory
  );

  const [leadStory, ...restStories] = filtered;

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>{t("newsIntroTitle")}</h1>
          <p>{t("newsIntroDesc")}</p>
        </div>
      </section>

      <div className="toolbar">
        <div className="filter-group">
          {NEWS_CATEGORIES.map((cat) => (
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

      {leadStory && (
        <article className="news-lead">
          <div className="card-meta" style={{ marginBottom: "10px" }}>
            <span className="badge">{t("featuredPrefix")} {pick(leadStory, "category")}</span>
            <span>{leadStory.date}</span>
          </div>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "8px" }}>{pick(leadStory, "title")}</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "8px" }}>{pick(leadStory, "summary")}</p>
          <p style={{ fontSize: "0.95rem" }}>{pick(leadStory, "content")}</p>
        </article>
      )}

      <div className="grid-3">
        {restStories.map((n) => (
          <article className="card" key={n.id}>
            <div className="card-meta">
              <span className="badge badge-teal">{pick(n, "category")}</span>
              <span>{n.date}</span>
            </div>
            <h3>{pick(n, "title")}</h3>
            <p>{pick(n, "summary")}</p>
            <p style={{ fontSize: "0.88rem", color: "var(--text)" }}>{pick(n, "content")}</p>
          </article>
        ))}
      </div>
    </>
  );
}
