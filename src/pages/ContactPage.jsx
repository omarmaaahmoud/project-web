import { useState } from "react";
import { saveContactMessage } from "../services/firebaseService";
import { isValidEmail } from "../utils/validation";

export default function ContactPage() {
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
    if (form.name.trim().length < 3) nextErrors.name = "Name must be at least 3 characters.";
    if (!isValidEmail(form.email)) nextErrors.email = "Please enter a valid email address.";
    if (form.subject.trim().length < 3) nextErrors.subject = "Please enter a subject.";
    if (form.message.trim().length < 10) nextErrors.message = "Message must be at least 10 characters.";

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
      const modeNote =
        result.mode === "firebase" ? "Saved to Firebase Firestore!" : "Saved in Local Demo Mode.";
      setAlert({
        type: "success",
        text: `Thank you, ${form.name.trim()}! Your message has been sent. (${modeNote})`
      });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setAlert({ type: "error", text: `Error sending message: ${err.message}` });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>Contact Us</h1>
          <p>Have a question, workshop idea, or partnership inquiry? Reach out to our student board.</p>
        </div>
      </section>

      <div className="bento-reverse">
        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>Campus Office</h2>
              <p>Visit us during university break hours</p>
            </div>
          </div>
          <div className="info-list">
            <div className="info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
              </svg>
              <div><strong>University:</strong> Borg El Arab Technological University</div>
            </div>
            <div className="info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              <div><strong>Faculty:</strong> Faculty of Industrial Technology and Energy</div>
            </div>
            <div className="info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div><strong>Department:</strong> Information Technology (Building B, Room 204)</div>
            </div>
            <div className="info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <div><strong>Office Hours:</strong> Sunday – Wednesday, 11:00 AM – 2:00 PM</div>
            </div>
            <div className="info-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <div><strong>Email:</strong> fixedsociety@batechu.edu.eg</div>
            </div>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <div>
              <h2>Send a Message</h2>
              <p>Messages are stored directly in Cloud Firestore</p>
            </div>
          </div>

          {alert && <div className={`alert alert-${alert.type} show`} role="status">{alert.text}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className={`form-group ${errors.name ? "has-error" : ""}`}>
              <label htmlFor="contactName">Your Name *</label>
              <input
                type="text"
                id="contactName"
                placeholder="Full Name"
                value={form.name}
                onChange={handleChange("name")}
              />
              <span className="error-text">{errors.name || ""}</span>
            </div>

            <div className={`form-group ${errors.email ? "has-error" : ""}`}>
              <label htmlFor="contactEmail">Email Address *</label>
              <input
                type="email"
                id="contactEmail"
                placeholder="name@example.com"
                value={form.email}
                onChange={handleChange("email")}
              />
              <span className="error-text">{errors.email || ""}</span>
            </div>

            <div className={`form-group ${errors.subject ? "has-error" : ""}`}>
              <label htmlFor="contactSubject">Subject *</label>
              <input
                type="text"
                id="contactSubject"
                placeholder="e.g. Volunteering as a Mentor"
                value={form.subject}
                onChange={handleChange("subject")}
              />
              <span className="error-text">{errors.subject || ""}</span>
            </div>

            <div className={`form-group ${errors.message ? "has-error" : ""}`}>
              <label htmlFor="contactMessage">Message *</label>
              <textarea
                id="contactMessage"
                rows="4"
                placeholder="Write your message here..."
                value={form.message}
                onChange={handleChange("message")}
              />
              <span className="error-text">{errors.message || ""}</span>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={submitting}>
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
