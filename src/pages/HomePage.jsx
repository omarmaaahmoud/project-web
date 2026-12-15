import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CLUB_DATA } from "../data/clubData";
import { useLanguage } from "../context/LanguageContext";

const STAT_ITEMS = [
  { target: 240, suffix: "+", key: "statStudents" },
  { target: 18, suffix: "", key: "statWorkshops" },
  { target: 4, suffix: "", key: "statTracks" },
  { target: 100, suffix: "%", key: "statFree" }
];

function formatDateBox(isoDate, isAr) {
  const parts = String(isoDate).split("-");
  const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthsAr = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
  const monthIdx = Number(parts[1]) - 1;
  const list = isAr ? monthsAr : monthsEn;
  return {
    day: parts[2] || "01",
    month: list[monthIdx] || list[11]
  };
}

export default function HomePage() {
  const [counts, setCounts] = useState(STAT_ITEMS.map(() => 0));
  const { t, pick, isAr } = useLanguage();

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
          <span className="hero-bento-pill">{t("heroUniversity")}</span>
          <div>
            <h1>{t("heroTitle")}</h1>
            <p style={{ marginTop: "12px" }}>{t("heroDesc")}</p>
          </div>
          <div className="hero-bento-actions">
            <Link to="/register" className="btn btn-white">{t("heroCtaRegister")}</Link>
            <Link to="/events" className="btn btn-outline-white">{t("heroCtaSchedule")}</Link>
          </div>
        </div>

        <div className="stats-bento">
          {STAT_ITEMS.map((stat, idx) => (
            <div className="stat-tile" key={stat.key}>
              <strong>{counts[idx]}{stat.suffix}</strong>
              <span>{t(stat.key)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="bento-split">
        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>{t("upcomingEvents")}</h2>
              <p>{t("upcomingEventsSub")}</p>
            </div>
            <Link to="/events" className="btn btn-outline btn-sm">{t("viewAll")}</Link>
          </div>

          <div className="event-row-list">
            {CLUB_DATA.events.slice(0, 3).map((ev) => {
              const dt = formatDateBox(ev.date, isAr);
              return (
                <div className="event-row" key={ev.id}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: 0 }}>
                    <div className="event-date-box">
                      <strong>{dt.day}</strong>
                      <span>{dt.month}</span>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="card-meta" style={{ marginBottom: "4px" }}>
                        <span className="badge">{pick(ev, "category")}</span>
                        <span>{pick(ev, "location")}</span>
                      </div>
                      <h3 style={{ fontSize: "1.02rem" }}>{pick(ev, "title")}</h3>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                    <Link className="btn btn-outline btn-sm" to={`/event-details?id=${encodeURIComponent(ev.id)}`}>
                      {t("details")}
                    </Link>
                    <Link className="btn btn-primary btn-sm" to={`/register?event=${encodeURIComponent(ev.id)}`}>
                      {t("register")}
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
              <h2>{t("latestNews")}</h2>
              <p>{t("latestNewsSub")}</p>
            </div>
            <Link to="/news" className="btn btn-outline btn-sm">{t("allNews")}</Link>
          </div>

          <div className="timeline-list">
            {CLUB_DATA.news.slice(0, 3).map((item) => (
              <div className="timeline-item" key={item.id}>
                <div className="card-meta">
                  <span className="badge badge-teal">{pick(item, "category")}</span>
                  <span>{item.date}</span>
                </div>
                <h4>{pick(item, "title")}</h4>
                <p>{pick(item, "summary")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>{t("techTracks")}</h2>
            <p>{t("techTracksSub")}</p>
          </div>
          <Link to="/about" className="btn btn-dark btn-sm">{t("exploreTracks")}</Link>
        </div>

        <div className="grid-4">
          <div className="card">
            <span className="badge">{t("track1Badge")}</span>
            <h3>{t("track1Title")}</h3>
            <p>{t("track1Desc")}</p>
          </div>
          <div className="card">
            <span className="badge badge-teal">{t("track2Badge")}</span>
            <h3>{t("track2Title")}</h3>
            <p>{t("track2Desc")}</p>
          </div>
          <div className="card">
            <span className="badge">{t("track3Badge")}</span>
            <h3>{t("track3Title")}</h3>
            <p>{t("track3Desc")}</p>
          </div>
          <div className="card">
            <span className="badge badge-teal">{t("track4Badge")}</span>
            <h3>{t("track4Title")}</h3>
            <p>{t("track4Desc")}</p>
          </div>
        </div>
      </section>
    </>
  );
}
