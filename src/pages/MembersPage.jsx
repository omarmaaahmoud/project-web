import { useState } from "react";
import { CLUB_DATA } from "../data/clubData";

const TRACKS = ["All", "Board", "Web", "AI", "Security"];

export default function MembersPage() {
  const [activeTrack, setActiveTrack] = useState("All");
  const [search, setSearch] = useState("");

  const head = CLUB_DATA.members.find((m) => m.role.toLowerCase().includes("head")) || CLUB_DATA.members[0];

  const query = search.trim().toLowerCase();
  const filtered = CLUB_DATA.members.filter((m) => {
    const matchesTrack = activeTrack === "All" || m.track === activeTrack;
    const matchesQuery =
      !query ||
      m.name.toLowerCase().includes(query) ||
      m.role.toLowerCase().includes(query) ||
      m.bio.toLowerCase().includes(query);
    return matchesTrack && matchesQuery;
  });

  return (
    <>
      <section className="head-spotlight">
        {head.photo ? (
          <img className="head-photo" src={head.photo} alt={head.name} />
        ) : (
          <div className="avatar">{head.initials}</div>
        )}
        <div style={{ flex: 1, minWidth: "240px" }}>
          <span className="badge" style={{ marginBottom: "8px" }}>{head.role}</span>
          <h1 style={{ fontSize: "1.8rem", marginBottom: "6px" }}>{head.name}</h1>
          <p style={{ color: "var(--text-muted)", maxWidth: "600px" }}>{head.bio}</p>
          <div className="card-meta" style={{ marginTop: "8px" }}>
            <span>Track: {head.track}</span>
            <span>• {head.level}</span>
          </div>
        </div>
      </section>

      <div className="toolbar">
        <div className="filter-group">
          {TRACKS.map((track) => (
            <button
              key={track}
              type="button"
              className={`filter-btn ${activeTrack === track ? "active" : ""}`}
              onClick={() => setActiveTrack(track)}
            >
              {track}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="search-input"
          placeholder="Search members by name or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid-3">
        {filtered.length ? (
          filtered.map((m) => (
            <article className="card" key={m.name}>
              <div className="member-top">
                {m.photo ? (
                  <img className="avatar-img" src={m.photo} alt={m.name} />
                ) : (
                  <div className="avatar">{m.initials}</div>
                )}
                <div>
                  <h3>{m.name}</h3>
                  <span className="badge badge-teal">{m.role}</span>
                </div>
              </div>
              <p>{m.bio}</p>
              <div className="card-meta">
                <span>Track: {m.track}</span>
                <span>• {m.level}</span>
              </div>
            </article>
          ))
        ) : (
          <div className="empty-state" style={{ gridColumn: "1 / -1" }}>
            No members found matching your search.
          </div>
        )}
      </div>
    </>
  );
}
