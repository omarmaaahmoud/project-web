import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CLUB_DATA } from "../data/clubData";
import { fetchRegistrations, saveRegistration } from "../services/firebaseService";
import { isValidEmail } from "../utils/validation";
import { useLanguage } from "../context/LanguageContext";

const LEVEL_KEY_MAP = {
  "First Level": "level1",
  "Second Level": "level2",
  "Third Level": "level3",
  "Fourth Level": "level4"
};

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const { t, pick } = useLanguage();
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
      nextErrors.fullName = t("errFullName");
    }
    if (!/^\d{6,12}$/.test(form.studentId.trim())) {
      nextErrors.studentId = t("errStudentId");
    }
    if (!isValidEmail(form.email)) {
      nextErrors.email = t("errEmail");
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim())) {
      nextErrors.phone = t("errPhone");
    }
    if (!form.level) {
      nextErrors.level = t("errLevel");
    }
    if (!form.eventId) {
      nextErrors.eventId = t("errEvent");
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const selectedEvent = CLUB_DATA.events.find((ev) => ev.id === form.eventId);
    const eventTitle = selectedEvent ? pick(selectedEvent, "title") : form.eventId;

    setSubmitting(true);
    try {
      const result = await saveRegistration({
        fullName: form.fullName.trim(),
        studentId: form.studentId.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        level: form.level,
        eventId: form.eventId,
        eventTitle: selectedEvent ? selectedEvent.title : form.eventId,
        notes: form.notes.trim()
      });

      const modeNote = result.mode === "firebase" ? t("savedFirestore") : t("savedDemo");

      setAlert({
        type: "success",
        text: `${t("regSuccessPrefix")} ${form.fullName.trim()} — "${eventTitle}". (${modeNote})`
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
      setAlert({ type: "error", text: `${t("regFailed")} ${err.message}` });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>{t("regIntroTitle")}</h1>
          <p>{t("regIntroDesc")}</p>
        </div>
      </section>

      <div className="bento-reverse">
        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>{t("recentRegsTitle")}</h2>
              <p>{t("recentRegsSub")}</p>
            </div>
          </div>
          {recentError ? (
            <p style={{ color: "var(--text-muted)" }}>{t("unableLoadRegs")} {recentError}</p>
          ) : !recent.length ? (
            <p style={{ color: "var(--text-muted)" }}>{t("noRegsYet")}</p>
          ) : (
            <div>
              {recent.map((item, idx) => {
                const initials = (item.fullName || "ST").trim().slice(0, 2).toUpperCase();
                const matchedEv = CLUB_DATA.events.find((ev) => ev.id === item.eventId);
                const localizedEvent = matchedEv ? pick(matchedEv, "title") : (item.eventTitle || item.eventId);
                const localizedLevel = LEVEL_KEY_MAP[item.level] ? t(LEVEL_KEY_MAP[item.level]) : item.level;
                return (
                  <div className="reg-item" key={`${item.email}-${idx}`}>
                    <div className="reg-avatar">{initials}</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                        <strong>{item.fullName}</strong>
                        <span className="badge badge-teal">{localizedLevel}</span>
                      </div>
                      <div style={{ fontSize: "0.84rem", color: "var(--text-muted)", marginTop: "3px" }}>
                        {localizedEvent}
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
              <h2>{t("regFormTitle")}</h2>
              <p>{t("regFormSub")}</p>
            </div>
          </div>

          {alert && <div className={`alert alert-${alert.type} show`} role="status">{alert.text}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className={`form-group ${errors.fullName ? "has-error" : ""}`}>
                <label htmlFor="regName">{t("fullNameLabel")}</label>
                <input
                  type="text"
                  id="regName"
                  placeholder={t("fullNamePh")}
                  value={form.fullName}
                  onChange={handleChange("fullName")}
                />
                <span className="error-text">{errors.fullName || ""}</span>
              </div>

              <div className={`form-group ${errors.studentId ? "has-error" : ""}`}>
                <label htmlFor="regStudentId">{t("studentIdLabel")}</label>
                <input
                  type="text"
                  id="regStudentId"
                  placeholder={t("studentIdPh")}
                  value={form.studentId}
                  onChange={handleChange("studentId")}
                />
                <span className="error-text">{errors.studentId || ""}</span>
              </div>

              <div className={`form-group ${errors.email ? "has-error" : ""}`}>
                <label htmlFor="regEmail">{t("univEmailLabel")}</label>
                <input
                  type="email"
                  id="regEmail"
                  placeholder={t("univEmailPh")}
                  value={form.email}
                  onChange={handleChange("email")}
                />
                <span className="error-text">{errors.email || ""}</span>
              </div>

              <div className={`form-group ${errors.phone ? "has-error" : ""}`}>
                <label htmlFor="regPhone">{t("phoneLabel")}</label>
                <input
                  type="tel"
                  id="regPhone"
                  placeholder={t("phonePh")}
                  value={form.phone}
                  onChange={handleChange("phone")}
                />
                <span className="error-text">{errors.phone || ""}</span>
              </div>

              <div className={`form-group ${errors.level ? "has-error" : ""}`}>
                <label htmlFor="regLevel">{t("levelLabel")}</label>
                <select id="regLevel" value={form.level} onChange={handleChange("level")}>
                  <option value="">{t("selectLevelOpt")}</option>
                  <option value="First Level">{t("level1")}</option>
                  <option value="Second Level">{t("level2")}</option>
                  <option value="Third Level">{t("level3")}</option>
                  <option value="Fourth Level">{t("level4")}</option>
                </select>
                <span className="error-text">{errors.level || ""}</span>
              </div>

              <div className={`form-group ${errors.eventId ? "has-error" : ""}`}>
                <label htmlFor="regEvent">{t("selectEventLabel")}</label>
                <select id="regEvent" value={form.eventId} onChange={handleChange("eventId")}>
                  <option value="">{t("selectEventOpt")}</option>
                  {CLUB_DATA.events.map((ev) => (
                    <option key={ev.id} value={ev.id}>
                      {pick(ev, "title")} ({ev.date})
                    </option>
                  ))}
                </select>
                <span className="error-text">{errors.eventId || ""}</span>
              </div>

              <div className="form-group full">
                <label htmlFor="regNotes">{t("notesLabel")}</label>
                <textarea
                  id="regNotes"
                  rows="3"
                  placeholder={t("notesPh")}
                  value={form.notes}
                  onChange={handleChange("notes")}
                />
                <span className="error-text"></span>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={submitting}>
              {submitting ? t("submittingBtn") : t("submitRegBtn")}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
