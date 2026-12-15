import { useState } from "react";
import { Link } from "react-router-dom";
import { CLUB_DATA } from "../data/clubData";

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>Frequently Asked Questions</h1>
          <p>Quick answers about joining FIXED Society, attending sessions, and registering for events.</p>
        </div>
      </section>

      <div className="bento-reverse">
        <div className="panel">
          <span className="badge" style={{ marginBottom: "10px" }}>Student Help Desk</span>
          <h2 style={{ marginBottom: "8px" }}>Still have questions?</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "18px" }}>
            Can&apos;t find the answer you&apos;re looking for? Send us a direct message or register for our next campus orientation.
          </p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link to="/contact" className="btn btn-primary btn-sm">Contact Us</Link>
            <Link to="/register" className="btn btn-outline btn-sm">Register Now</Link>
          </div>
        </div>

        <div>
          {CLUB_DATA.faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div className={`faq-item ${isOpen ? "open" : ""}`} key={item.q}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                </button>
                <div className="faq-answer">{item.a}</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
