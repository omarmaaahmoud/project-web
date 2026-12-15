import { useState } from "react";
import { CLUB_DATA } from "../data/clubData";
import { useLanguage } from "../context/LanguageContext";

const TRACKS = [
  { value: "All", key: "trackAll" },
  { value: "Board", key: "trackBoard" },
  { value: "Web", key: "trackWeb" },
  { value: "AI", key: "trackAI" },
  { value: "Security", key: "trackSecurity" }
];

export default function MembersPage() {
  const [activeTrack, setActiveTrack] = useState("All");
  const [search, setSearch] = useState("");
  const { t, pick } = useLanguage();

  const head = CLUB_DATA.members.find((m) => m.role.toLowerCase().includes("head")) || CLUB_DATA.members[0];

  const query = search.trim().toLowerCase();
  const filtered = CLUB_DATA.members.filter((m) => {
    const matchesTrack = activeTrack === "All" || m.track === activeTrack;
    const matchesQuery =
      !query ||
      [m.name, m.nameAr, m.role, m.roleAr, m.bio, m.bioAr, m.track, m.trackAr]
        .filter(Boolean)
        .some((val) => val.toLowerCase().includes(query));
    return matchesTrack && matchesQuery;
  });

  return (
    <>
      <section className="head-spotlight">
        {head.photo ? (
          <img className="head-photo" src={head.photo} alt={pick(head, "name")} />
        ) : (
          <div className="avatar">{head.initials}</div>
        )}
        <div style={{ flex: 1, minWidth: "240px" }}>
          <span className="badge" style={{ marginBottom: "8px" }}>{pick(head, "role")}</span>
          <h1 style={{ fontSize: "1.8rem", marginBottom: "6px" }}>{pick(head, "name")}</h1>
          <p style={{ color: "var(--text-muted)", maxWidth: "600px" }}>{pick(head, "bio")}</p>
          <div className="card-meta" style={{ marginTop: "8px" }}>
            <span>{t("trackLabel")} {pick(head, "track")}</span>
            <span>• {pick(head, "level")}</span>
          </div>
        </div>
      </section>

      <div className="toolbar">
        <div className="filter-group">
          {TRACKS.map((track) => (
            <button
              key={track.value}
              type="button"
              className={`filter-btn ${activeTrack === track.value ? "active" : ""}`}
              onClick={() => setActiveTrack(track.value)}
            >
              {t(track.key)}
            </button>
          ))}
        </div>
        <input
          type="search"
          className="search-input"
          placeholder={t("searchMembersPlaceholder")}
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
                  <img className="avatar-img" src={m.photo} alt={pick(m, "name")} />
                ) : (
                  <div className="avatar">{m.initials}</div>
                )}
                <div>
                  <h3>{pick(m, "name")}</h3>
                  <span className="badge badge-teal">{pick(m, "role")}</span>
                </div>
              </div>
              <p>{pick(m, "bio")}</p>
              <div className="card-meta">
                <span>{t("trackLabel")} {pick(m, "track")}</span>
                <span>• {pick(m, "level")}</span>
              </div>
            </article>
          ))
        ) : (
          <div className="empty-state" style={{ gridColumn: "1 / -1" }}>
            {t("noMembersMatch")}
          </div>
        )}
      </div>
    </>
  );
}
