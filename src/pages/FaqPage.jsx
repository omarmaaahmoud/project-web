import { useState } from "react";
import { Link } from "react-router-dom";
import { CLUB_DATA } from "../data/clubData";
import { useLanguage } from "../context/LanguageContext";

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState(0);
  const { t, pick } = useLanguage();

  return (
    <>
      <section className="page-intro">
        <div>
          <h1>{t("faqIntroTitle")}</h1>
          <p>{t("faqIntroDesc")}</p>
        </div>
      </section>

      <div className="bento-reverse">
        <div className="panel">
          <span className="badge" style={{ marginBottom: "10px" }}>{t("helpDeskBadge")}</span>
          <h2 style={{ marginBottom: "8px" }}>{t("stillQuestions")}</h2>
          <p style={{ color: "var(--text-muted)", marginBottom: "18px" }}>
            {t("stillQuestionsDesc")}
          </p>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <Link to="/contact" className="btn btn-primary btn-sm">{t("contactUsBtn")}</Link>
            <Link to="/register" className="btn btn-outline btn-sm">{t("registerNow")}</Link>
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
                  <span>{pick(item, "q")}</span>
                  <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                </button>
                <div className="faq-answer">{pick(item, "a")}</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
