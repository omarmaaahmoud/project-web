import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CLUB_DATA } from "../data/clubData";

const STAT_ITEMS = [
  { target: 240, suffix: "+", label: "Active Students" },
  { target: 18, suffix: "", label: "Workshops / Year" },
  { target: 4, suffix: "", label: "Tech Tracks" },
  { target: 100, suffix: "%", label: "Free to Join" }
];

function formatDateBox(isoDate) {
  const parts = String(isoDate).split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthIdx = Number(parts[1]) - 1;
  return {
    day: parts[2] || "01",
    month: months[monthIdx] || "Dec"
  };
}

export default function HomePage() {
  const [counts, setCounts] = useState(STAT_ITEMS.map(() => 0));

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setCounts(STAT_ITEMS.map((s) => s.target));
      return;
    }

    const duration = 1200;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(STAT_ITEMS.map((s) => Math.round(s.target * eased)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <>
      <section className="bento-split">
        <div className="hero-bento">
          <span className="hero-bento-pill">Borg El Arab Technological University</span>
          <div>
            <h1>Build, Learn, and Innovate with FIXED Society</h1>
            <p style={{ marginTop: "12px" }}>
              The official student technology portal at the Faculty of Industrial Technology and Energy.
              Explore upcoming labs, connect with team leads, and reserve your workshop seat.
            </p>
          </div>
          <div className="hero-bento-actions">
            <Link to="/register" className="btn btn-white">Register for an Event</Link>
            <Link to="/events" className="btn btn-outline-white">Browse Schedule</Link>
          </div>
        </div>

        <div className="stats-bento">
          {STAT_ITEMS.map((stat, idx) => (
            <div className="stat-tile" key={stat.label}>
              <strong>{counts[idx]}{stat.suffix}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bento-split">
        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>Upcoming Events</h2>
              <p>Next workshops and hackathons on campus</p>
            </div>
            <Link to="/events" className="btn btn-outline btn-sm">View All</Link>
          </div>

          <div className="event-row-list">
            {CLUB_DATA.events.slice(0, 3).map((ev) => {
              const dt = formatDateBox(ev.date);
              return (
                <div className="event-row" key={ev.id}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: 0 }}>
                    <div className="event-date-box">
                      <strong>{dt.day}</strong>
                      <span>{dt.month}</span>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="card-meta" style={{ marginBottom: "4px" }}>
                        <span className="badge">{ev.category}</span>
                        <span>{ev.location}</span>
                      </div>
                      <h3 style={{ fontSize: "1.02rem" }}>{ev.title}</h3>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                    <Link className="btn btn-outline btn-sm" to={`/event-details?id=${encodeURIComponent(ev.id)}`}>
                      Details
                    </Link>
                    <Link className="btn btn-primary btn-sm" to={`/register?event=${encodeURIComponent(ev.id)}`}>
                      Register
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>Latest News</h2>
              <p>Club announcements &amp; recaps</p>
            </div>
            <Link to="/news" className="btn btn-outline btn-sm">All News</Link>
          </div>

          <div className="timeline-list">
            {CLUB_DATA.news.slice(0, 3).map((item) => (
              <div className="timeline-item" key={item.id}>
                <div className="card-meta">
                  <span className="badge badge-teal">{item.category}</span>
                  <span>{item.date}</span>
                </div>
                <h4>{item.title}</h4>
                <p>{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Technology Tracks</h2>
            <p>Pick a student track and learn alongside mentors</p>
          </div>
          <Link to="/about" className="btn btn-dark btn-sm">Explore Club Tracks</Link>
        </div>

        <div className="grid-4">
          <div className="card">
            <span className="badge">01 • Web</span>
            <h3>Web Development</h3>
            <p>HTML5, CSS Grid, JavaScript, React, and Firebase cloud integration.</p>
          </div>
          <div className="card">
            <span className="badge badge-teal">02 • Mobile</span>
            <h3>Mobile Apps</h3>
            <p>Cross-platform campus tools and responsive mobile UI design.</p>
          </div>
          <div className="card">
            <span className="badge">03 • AI</span>
            <h3>AI &amp; Data Science</h3>
            <p>Python workflows, analytics, and introductory ML models.</p>
          </div>
          <div className="card">
            <span className="badge badge-teal">04 • Cloud</span>
            <h3>Cloud &amp; Security</h3>
            <p>Firestore databases, authentication, and safe coding habits.</p>
          </div>
        </div>
      </section>
    </>
  );
}
