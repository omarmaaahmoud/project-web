import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { subscribeToAuth } from "../services/firebaseService";
import { useLanguage } from "../context/LanguageContext";

export default function Sidebar({ isOpen, onClose }) {
  const [user, setUser] = useState(null);
  const { t } = useLanguage();

  useEffect(() => {
    return subscribeToAuth(setUser);
  }, []);

  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} />}
      <aside className={`app-sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-top">
          <Link to="/" className="sidebar-brand" onClick={onClose}>
            <img
              src="images/fixed-society-logo.jpg"
              alt="FIXED Society Logo"
              className="sidebar-logo-img"
            />
            <div>
              <strong>{t("brandName")}</strong>
              <small>{t("brandSub")}</small>
            </div>
          </Link>
          <button
            type="button"
            className="sidebar-close-btn"
            aria-label="Close navigation"
            onClick={onClose}
          >
            &times;
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <div className="sidebar-group">
            <span className="sidebar-label">{t("discover")}</span>
            <NavLink to="/" end onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              <span>{t("navHome")}</span>
            </NavLink>
            <NavLink to="/about" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
              <span>{t("navAbout")}</span>
            </NavLink>
            <NavLink to="/events" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              <span>{t("navEvents")}</span>
            </NavLink>
            <NavLink to="/event-details" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>{t("navSchedule")}</span>
            </NavLink>
            <NavLink to="/members" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              <span>{t("navMembers")}</span>
            </NavLink>
          </div>

          <div className="sidebar-group">
            <span className="sidebar-label">{t("community")}</span>
            <NavLink to="/news" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/></svg>
              <span>{t("navNews")}</span>
            </NavLink>
            <NavLink to="/gallery" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
              <span>{t("navGallery")}</span>
            </NavLink>
            <NavLink to="/faq" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              <span>{t("navFaq")}</span>
            </NavLink>
            <NavLink to="/contact" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>
              <span>{t("navContact")}</span>
            </NavLink>
          </div>

          <div className="sidebar-group">
            <span className="sidebar-label">{t("portal")}</span>
            <NavLink to="/register" className="sidebar-cta" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>
              <span>{t("navRegister")}</span>
            </NavLink>
            <NavLink to="/login" onClick={onClose}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>
              <span>{user?.email ? t("navAccount") : t("navLogin")}</span>
            </NavLink>
          </div>
        </nav>

        <div className="sidebar-footer">
          {user?.email ? (
            <Link to="/login" className="user-chip" onClick={onClose}>
              <span className="user-chip-dot" />
              <div style={{ minWidth: 0 }}>
                <strong>{user.fullName || t("memberLabel")}</strong>
                <small>{user.email}</small>
              </div>
            </Link>
          ) : (
            <div className="sidebar-note">
              <strong>{t("univShort")}</strong>
              <span>{t("deptLevel")}</span>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
