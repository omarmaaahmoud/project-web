import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const ROUTE_TITLE_KEYS = {
  "/": "titleHome",
  "/about": "titleAbout",
  "/events": "titleEvents",
  "/event-details": "titleSchedule",
  "/members": "titleMembers",
  "/news": "titleNews",
  "/gallery": "titleGallery",
  "/register": "titleRegister",
  "/contact": "titleContact",
  "/faq": "titleFaq",
  "/login": "titleLogin"
};

export default function TopBar({ onOpenSidebar }) {
  const { pathname } = useLocation();
  const { t, toggleLanguage } = useLanguage();
  const titleKey = ROUTE_TITLE_KEYS[pathname] || "titleHome";
  const pageTitle = t(titleKey);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div>
          <span className="topbar-crumb">{t("crumbPrefix")}</span>
          <strong className="topbar-title">{pageTitle}</strong>
        </div>
      </div>

      <div className="topbar-actions">
        <span className="campus-pill">{t("deptLevel")}</span>
        <button
          type="button"
          className="btn btn-outline btn-sm lang-toggle-btn"
          onClick={toggleLanguage}
        >
          {t("langSwitchLabel")}
        </button>
        <Link to="/register" className="btn btn-primary btn-sm">
          {t("joinEventBtn")}
        </Link>
        <button
          type="button"
          className="topbar-menu-btn"
          aria-label="Open menu"
          onClick={onOpenSidebar}
        >
          ☰
        </button>
      </div>
    </header>
  );
}
