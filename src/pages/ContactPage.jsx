import { useState } from "react";
import { saveContactMessage } from "../services/firebaseService";
import { isValidEmail } from "../utils/validation";
import { useLanguage } from "../context/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    const nextErrors = {};
    if (form.name.trim().length < 3) nextErrors.name = t("errContactName");
    if (!isValidEmail(form.email)) nextErrors.email = t("errEmail");
    if (form.subject.trim().length < 3) nextErrors.subject = t("errContactSubject");
    if (form.message.trim().length < 10) nextErrors.message = t("errContactMsg");

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await saveContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim(),
        message: form.message.trim()
      });
      const modeNote = result.mode === "firebase" ? t("savedFirestore") : t("savedDemo");
      setAlert({
        type: "success",
        text: `${t("contactSuccess")} (${form.name.trim()} — ${modeNote})`
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setAlert({ type: "error", text: `${t("contactError")} ${err.message}` });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>{t("contactIntroTitle")}</h1>
          <p>{t("contactIntroDesc")}</p>
        </div>
      </section>

      <div className="bento-reverse">
        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>{t("campusOffice")}</h2>
              <p>{t("campusOfficeSub")}</p>
            </div>
          </div>
          <div className="info-list">
            <div className="info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
              </svg>
              <div><strong>{t("univLabel")}</strong> {t("univName")}</div>
            </div>
            <div className="info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              <div><strong>{t("facultyLabel")}</strong> {t("facultyName")}</div>
            </div>
            <div className="info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div><strong>{t("deptLabel")}</strong> {t("deptName")}</div>
            </div>
            <div className="info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <div><strong>{t("hoursLabel")}</strong> {t("hoursValue")}</div>
            </div>
            <div className="info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <div><strong>{t("emailLabel")}</strong> fixedsociety@batechu.edu.eg</div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>{t("sendMsgTitle")}</h2>
              <p>{t("sendMsgSub")}</p>
            </div>
          </div>

          {alert && <div className={`alert alert-${alert.type} show`} role="status">{alert.text}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className={`form-group ${errors.name ? "has-error" : ""}`}>
              <label htmlFor="contactName">{t("yourNameLabel")}</label>
              <input
                type="text"
                id="contactName"
                placeholder={t("yourNamePh")}
                value={form.name}
                onChange={handleChange("name")}
              />
              <span className="error-text">{errors.name || ""}</span>
            </div>

            <div className={`form-group ${errors.email ? "has-error" : ""}`}>
              <label htmlFor="contactEmail">{t("emailAddrLabel")}</label>
              <input
                type="email"
                id="contactEmail"
                placeholder={t("emailAddrPh")}
                value={form.email}
                onChange={handleChange("email")}
              />
              <span className="error-text">{errors.email || ""}</span>
            </div>

            <div className={`form-group ${errors.subject ? "has-error" : ""}`}>
              <label htmlFor="contactSubject">{t("subjectLabel")}</label>
              <input
                type="text"
                id="contactSubject"
                placeholder={t("subjectPh")}
                value={form.subject}
                onChange={handleChange("subject")}
              />
              <span className="error-text">{errors.subject || ""}</span>
            </div>

            <div className={`form-group ${errors.message ? "has-error" : ""}`}>
              <label htmlFor="contactMessage">{t("messageLabel")}</label>
              <textarea
                id="contactMessage"
                rows="4"
                placeholder={t("messagePh")}
                value={form.message}
                onChange={handleChange("message")}
              />
              <span className="error-text">{errors.message || ""}</span>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={submitting}>
              {submitting ? t("sendingBtn") : t("sendMsgBtn")}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
