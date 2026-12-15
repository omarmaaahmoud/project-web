import { useState } from "react";
import { Link } from "react-router-dom";
import { CLUB_DATA } from "../data/clubData";
import { useLanguage } from "../context/LanguageContext";

const CATEGORIES = [
  { value: "All", key: "catAll" },
  { value: "Workshop", key: "catWorkshop" },
  { value: "Hackathon", key: "catHackathon" },
  { value: "Seminar", key: "catSeminar" }
];

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const { t, pick } = useLanguage();

  const query = search.trim().toLowerCase();
  const selected = activeCategory.toLowerCase();

  const filtered = CLUB_DATA.events.filter((ev) => {
    const category = (ev.category || "").toLowerCase();
    const matchesCategory = selected === "all" || category === selected;
    const matchesQuery =
      !query ||
      [ev.title, ev.titleAr, ev.location, ev.locationAr, ev.summary, ev.summaryAr, ev.category, ev.categoryAr]
        .filter(Boolean)
        .some((val) => val.toLowerCase().includes(query));
    return matchesCategory && matchesQuery;
  });

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>{t("upcomingEvents")}</h1>
          <p>{t("eventsIntroDesc")}</p>
        </div>
        <Link to="/register" className="btn btn-white">{t("registerSeatBtn")}</Link>
      </section>

      <div className="toolbar">
        <div className="filter-group">
          {CATEGORIES.map((cat) => (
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
        <input
          type="search"
          className="search-input"
          placeholder={t("searchEventsPlaceholder")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid-2">
        {filtered.length ? (
          filtered.map((ev) => (
            <article className="card" key={ev.id}>
              <div className="card-meta">
                <span className="badge">{pick(ev, "category")}</span>
                <span>{ev.date}</span>
                <span>• {pick(ev, "time")}</span>
              </div>
              <h3>{pick(ev, "title")}</h3>
              <p>{pick(ev, "summary")}</p>
              <div className="card-meta">
                <span><strong>{t("locationLabel")}</strong> {pick(ev, "location")}</span>
                <span><strong>{t("speakerLabel")}</strong> {pick(ev, "speaker")}</span>
                <span><strong>{t("seatsLabel")}</strong> {ev.seats}</span>
              </div>
              <div className="card-footer">
                <Link className="btn btn-outline btn-sm" to={`/event-details?id=${encodeURIComponent(ev.id)}`}>
                  {t("viewSchedule")}
                </Link>
                <Link className="btn btn-primary btn-sm" to={`/register?event=${encodeURIComponent(ev.id)}`}>
                  {t("registerNow")}
                </Link>
              </div>
            </article>
          ))
        ) : (
          <div className="empty-state" style={{ gridColumn: "1 / -1" }}>
            {t("noEventsMatch")}
          </div>
        )}
      </div>
    </>
  );
}
