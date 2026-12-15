import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="workspace-footer">
      <div className="workspace-footer-inner">
        <div className="workspace-footer-top">
          <div className="footer-brand">
            <img
              src="images/fixed-society-logo.jpg"
              alt="FIXED Society Logo"
              className="footer-logo-img"
            />
            <div>
              <strong style={{ color: "var(--text)", fontSize: "1rem" }}>{t("brandName")}</strong>
              <p style={{ marginTop: "4px", fontSize: "0.84rem" }}>
                {t("footerDesc")}
              </p>
            </div>
          </div>

          <div className="footer-col">
            <h4>{t("discover")}</h4>
            <Link to="/">{t("navHome")}</Link>
            <Link to="/about">{t("navAbout")}</Link>
            <Link to="/events">{t("navEvents")}</Link>
            <Link to="/event-details">{t("navSchedule")}</Link>
          </div>

          <div className="footer-col">
            <h4>{t("community")}</h4>
            <Link to="/members">{t("navMembers")}</Link>
            <Link to="/news">{t("navNews")}</Link>
            <Link to="/gallery">{t("navGallery")}</Link>
            <Link to="/faq">{t("navFaq")}</Link>
          </div>

          <div className="footer-col">
            <h4>{t("portal")}</h4>
            <Link to="/register">{t("register")}</Link>
            <Link to="/contact">{t("navContact")}</Link>
            <Link to="/login">{t("navLogin")}</Link>
          </div>
        </div>

        <div className="workspace-footer-bottom">
          {t("footerRights")}
        </div>
      </div>
    </footer>
  );
}
