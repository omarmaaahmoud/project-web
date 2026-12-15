import { useState } from "react";
import { Link } from "react-router-dom";
import { CLUB_DATA } from "../data/clubData";

const CATEGORIES = ["All", "Workshop", "Hackathon", "Seminar"];

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();
  const selected = activeCategory.toLowerCase();

  const filtered = CLUB_DATA.events.filter((ev) => {
    const category = (ev.category || "").toLowerCase();
    const matchesCategory = selected === "all" || category === selected;
    const matchesQuery =
      !query ||
      ev.title.toLowerCase().includes(query) ||
      ev.location.toLowerCase().includes(query) ||
      ev.summary.toLowerCase().includes(query) ||
      category.includes(query);
    return matchesCategory && matchesQuery;
  });

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>Upcoming Events</h1>
          <p>Browse workshops, seminars, and hackathons. Filter by category or search by topic and location.</p>
        </div>
        <Link to="/register" className="btn btn-white">Register Seat</Link>
      </section>

      <div className="toolbar">
        <div className="filter-group">
          {CATEGORIES.map((cat) => (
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
        <input
          type="search"
          className="search-input"
          placeholder="Search events or locations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid-2">
        {filtered.length ? (
          filtered.map((ev) => (
            <article className="card" key={ev.id}>
              <div className="card-meta">
                <span className="badge">{ev.category}</span>
                <span>{ev.date}</span>
                <span>• {ev.time}</span>
              </div>
              <h3>{ev.title}</h3>
              <p>{ev.summary}</p>
              <div className="card-meta">
                <span><strong>Location:</strong> {ev.location}</span>
                <span><strong>Speaker:</strong> {ev.speaker}</span>
                <span><strong>Seats:</strong> {ev.seats}</span>
              </div>
              <div className="card-footer">
                <Link className="btn btn-outline btn-sm" to={`/event-details?id=${encodeURIComponent(ev.id)}`}>
                  View Schedule
                </Link>
                <Link className="btn btn-primary btn-sm" to={`/register?event=${encodeURIComponent(ev.id)}`}>
                  Register Now
                </Link>
              </div>
            </article>
          ))
        ) : (
          <div className="empty-state" style={{ gridColumn: "1 / -1" }}>
            No events match your search.
          </div>
        )}
      </div>
    </>
  );
}
