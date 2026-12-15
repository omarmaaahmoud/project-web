import { Link, useSearchParams } from "react-router-dom";
import { CLUB_DATA } from "../data/clubData";

export default function EventDetailsPage() {
  const [searchParams] = useSearchParams();
  const eventId = searchParams.get("id") || CLUB_DATA.events[0].id;
  const ev = CLUB_DATA.events.find((item) => item.id === eventId) || CLUB_DATA.events[0];

  return (
    <>
      <section className="page-intro">
        <div>
          <span className="badge" style={{ marginBottom: "10px" }}>{ev.category}</span>
          <h1>{ev.title}</h1>
          <p>{ev.summary}</p>
        </div>
        <Link className="btn btn-white" to={`/register?event=${encodeURIComponent(ev.id)}`}>
          Register for Event
        </Link>
      </section>

      <div className="bento-split">
        <div className="panel">
          <div className="panel-header">
            <h2>About This Session</h2>
          </div>
          <p style={{ color: "var(--text-muted)", marginBottom: "18px" }}>{ev.description}</p>
          <div className="info-list">
            <div className="info-item"><strong>Date:</strong> {ev.date}</div>
            <div className="info-item"><strong>Time:</strong> {ev.time}</div>
            <div className="info-item"><strong>Location:</strong> {ev.location}</div>
            <div className="info-item"><strong>Speaker:</strong> {ev.speaker}</div>
            <div className="info-item"><strong>Available Seats:</strong> {ev.seats}</div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2>Session Agenda</h2>
          </div>
          <div className="timeline-list" style={{ marginBottom: "24px" }}>
            {ev.agenda.map((step) => (
              <div className="timeline-item" key={step}>
                <h4>{step}</h4>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link className="btn btn-primary" to={`/register?event=${encodeURIComponent(ev.id)}`}>
              Reserve Seat
            </Link>
            <Link className="btn btn-outline" to="/events">All Events</Link>
          </div>
        </div>
      </div>
    </>
  );
}
