import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CLUB_DATA } from "../data/clubData";
import { fetchRegistrations, saveRegistration } from "../services/firebaseService";
import { isValidEmail } from "../utils/validation";

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const initialEvent = searchParams.get("event");
  const validInitial = CLUB_DATA.events.some((e) => e.id === initialEvent) ? initialEvent : "";

  const [form, setForm] = useState({
    fullName: "",
    studentId: "",
    email: "",
    phone: "",
    level: "",
    eventId: validInitial,
    notes: ""
  });
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [recent, setRecent] = useState([]);
  const [recentError, setRecentError] = useState("");

  const loadRecent = async () => {
    try {
      const items = await fetchRegistrations(5);
      setRecent(items);
      setRecentError("");
    } catch (err) {
      setRecentError(err.message);
    }
  };

  useEffect(() => {
    loadRecent();
  }, []);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    const nextErrors = {};
    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = "Please enter your full name (at least 3 characters).";
    }
    if (!/^\d{6,12}$/.test(form.studentId.trim())) {
      nextErrors.studentId = "Student ID must be 6 to 12 digits (also used as your login password).";
    }
    if (!isValidEmail(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim())) {
      nextErrors.phone = "Please enter a valid phone number.";
    }
    if (!form.level) {
      nextErrors.level = "Please select your academic level.";
    }
    if (!form.eventId) {
      nextErrors.eventId = "Please select an event.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const selectedEvent = CLUB_DATA.events.find((ev) => ev.id === form.eventId);
    const eventTitle = selectedEvent ? selectedEvent.title : form.eventId;

    setSubmitting(true);
    try {
      const result = await saveRegistration({
        fullName: form.fullName.trim(),
        studentId: form.studentId.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        level: form.level,
        eventId: form.eventId,
        eventTitle,
        notes: form.notes.trim()
      });

      const modeNote =
        result.mode === "firebase" ? "Saved to Firebase Firestore!" : "Saved in Local Demo Mode.";

      setAlert({
        type: "success",
        text: `Registration successful! Welcome ${form.fullName.trim()} to "${eventTitle}". (${modeNote})`
      });
      setForm({
        fullName: "",
        studentId: "",
        email: "",
        phone: "",
        level: "",
        eventId: "",
        notes: ""
      });
      loadRecent();
    } catch (err) {
      setAlert({ type: "error", text: `Failed to submit registration: ${err.message}` });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>Event Registration</h1>
          <p>Reserve your seat for upcoming FIXED Society workshops, seminars, and hackathons.</p>
        </div>
      </section>

      <div className="bento-reverse">
        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>Recent Registrations</h2>
              <p>Live submissions synced from Cloud Firestore</p>
            </div>
          </div>
          {recentError ? (
            <p style={{ color: "var(--text-muted)" }}>Unable to load registrations: {recentError}</p>
          ) : !recent.length ? (
            <p style={{ color: "var(--text-muted)" }}>No registrations submitted yet.</p>
          ) : (
            <div>
              {recent.map((item, idx) => {
                const initials = (item.fullName || "ST").trim().slice(0, 2).toUpperCase();
                return (
                  <div className="reg-item" key={`${item.email}-${idx}`}>
                    <div className="reg-avatar">{initials}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                        <strong>{item.fullName}</strong>
                        <span className="badge badge-teal">{item.level}</span>
                      </div>
                      <div style={{ fontSize: "0.84rem", color: "var(--text-muted)", marginTop: "3px" }}>
                        {item.eventTitle || item.eventId}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>Student Registration Form</h2>
              <p>Your Student ID also unlocks your Member Portal login</p>
            </div>
          </div>

          {alert && <div className={`alert alert-${alert.type} show`} role="status">{alert.text}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className={`form-group ${errors.fullName ? "has-error" : ""}`}>
                <label htmlFor="regName">Full Name *</label>
                <input
                  type="text"
                  id="regName"
                  placeholder="e.g. Omar Mahmoud"
                  value={form.fullName}
                  onChange={handleChange("fullName")}
                />
                <span className="error-text">{errors.fullName || ""}</span>
              </div>

              <div className={`form-group ${errors.studentId ? "has-error" : ""}`}>
                <label htmlFor="regStudentId">Student ID *</label>
                <input
                  type="text"
                  id="regStudentId"
                  placeholder="e.g. 24010512"
                  value={form.studentId}
                  onChange={handleChange("studentId")}
                />
                <span className="error-text">{errors.studentId || ""}</span>
              </div>

              <div className={`form-group ${errors.email ? "has-error" : ""}`}>
                <label htmlFor="regEmail">University Email *</label>
                <input
                  type="email"
                  id="regEmail"
                  placeholder="student@batechu.edu.eg"
                  value={form.email}
                  onChange={handleChange("email")}
                />
                <span className="error-text">{errors.email || ""}</span>
              </div>

              <div className={`form-group ${errors.phone ? "has-error" : ""}`}>
                <label htmlFor="regPhone">Phone Number *</label>
                <input
                  type="tel"
                  id="regPhone"
                  placeholder="01012345678"
                  value={form.phone}
                  onChange={handleChange("phone")}
                />
                <span className="error-text">{errors.phone || ""}</span>
              </div>

              <div className={`form-group ${errors.level ? "has-error" : ""}`}>
                <label htmlFor="regLevel">Academic Level *</label>
                <select id="regLevel" value={form.level} onChange={handleChange("level")}>
                  <option value="">-- Select Level --</option>
                  <option value="First Level">First Level</option>
                  <option value="Second Level">Second Level</option>
                  <option value="Third Level">Third Level</option>
                  <option value="Fourth Level">Fourth Level</option>
                </select>
                <span className="error-text">{errors.level || ""}</span>
              </div>

              <div className={`form-group ${errors.eventId ? "has-error" : ""}`}>
                <label htmlFor="regEvent">Select Event *</label>
                <select id="regEvent" value={form.eventId} onChange={handleChange("eventId")}>
                  <option value="">-- Choose an Event --</option>
                  {CLUB_DATA.events.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {ev.title} ({ev.date})
                    </option>
                  ))}
                </select>
                <span className="error-text">{errors.eventId || ""}</span>
              </div>

              <div className="form-group full">
                <label htmlFor="regNotes">Notes or Experience Level (Optional)</label>
                <textarea
                  id="regNotes"
                  rows="3"
                  placeholder="Tell us what you hope to learn..."
                  value={form.notes}
                  onChange={handleChange("notes")}
                />
                <span className="error-text"></span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Registration"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
