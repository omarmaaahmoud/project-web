import { Link, useLocation } from "react-router-dom";

const ROUTE_TITLES = {
  "/": "Dashboard Overview",
  "/about": "About FIXED Society",
  "/events": "Events & Workshops",
  "/event-details": "Event Schedule & Details",
  "/members": "Club Leadership & Members",
  "/news": "News & Announcements",
  "/gallery": "Activity Gallery",
  "/register": "Event Registration",
  "/contact": "Contact Us",
  "/faq": "Frequently Asked Questions",
  "/login": "Member Portal"
};

export default function TopBar({ onOpenSidebar }) {
  const { pathname } = useLocation();
  const pageTitle = ROUTE_TITLES[pathname] || "Club Portal";

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div>
          <span className="topbar-crumb">FIXED Society /</span>
          <strong className="topbar-title">{pageTitle}</strong>
        </div>
      </div>

      <div className="topbar-actions">
        <span className="campus-pill">IT Dept • Level 2</span>
        <Link to="/register" className="btn btn-primary btn-sm">
          + Join Event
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
