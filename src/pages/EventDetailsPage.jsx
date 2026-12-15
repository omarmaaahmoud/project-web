import { Link, useSearchParams } from "react-router-dom";
import { CLUB_DATA } from "../data/clubData";
import { useLanguage } from "../context/LanguageContext";

export default function EventDetailsPage() {
  const [searchParams] = useSearchParams();
  const { t, pick } = useLanguage();
  const eventId = searchParams.get("id") || CLUB_DATA.events[0].id;
  const ev = CLUB_DATA.events.find((item) => item.id === eventId) || CLUB_DATA.events[0];
  const agenda = pick(ev, "agenda") || [];

  return (
    <>
      <section className="page-intro">
        <div>
          <span className="badge" style={{ marginBottom: "10px" }}>{pick(ev, "category")}</span>
          <h1>{pick(ev, "title")}</h1>
          <p>{pick(ev, "summary")}</p>
        </div>
        <Link className="btn btn-white" to={`/register?event=${encodeURIComponent(ev.id)}`}>
          {t("heroCtaRegister")}
        </Link>
      </section>

      <div className="bento-split">
        <div className="panel">
          <div className="panel-header">
            <h2>{t("aboutSession")}</h2>
          </div>
          <p style={{ color: "var(--text-muted)", marginBottom: "18px" }}>{pick(ev, "description")}</p>
          <div className="info-list">
            <div className="info-item"><strong>{t("dateLabel")}</strong> {ev.date}</div>
            <div className="info-item"><strong>{t("timeLabel")}</strong> {pick(ev, "time")}</div>
            <div className="info-item"><strong>{t("locationLabel")}</strong> {pick(ev, "location")}</div>
            <div className="info-item"><strong>{t("speakerLabel")}</strong> {pick(ev, "speaker")}</div>
            <div className="info-item"><strong>{t("availableSeatsLabel")}</strong> {ev.seats}</div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2>{t("sessionAgenda")}</h2>
          </div>
          <div className="timeline-list" style={{ marginBottom: "24px" }}>
            {agenda.map((step) => (
              <div className="timeline-item" key={step}>
                <h4>{step}</h4>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link className="btn btn-primary" to={`/register?event=${encodeURIComponent(ev.id)}`}>
              {t("reserveSeat")}
            </Link>
            <Link className="btn btn-outline" to="/events">{t("allEventsBtn")}</Link>
          </div>
        </div>
      </div>
    </>
  );
}
