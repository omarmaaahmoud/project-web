import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { subscribeToAuth } from "../services/firebaseService";

export default function Sidebar({ isOpen, onClose }) {
  const [user, setUser] = useState(null);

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
              <strong>FIXED Society</strong>
              <small>IT Dept • Portal</small>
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
            <span className="sidebar-label">Discover</span>
            <NavLink to="/" end onClick={onClose}>Home Overview</NavLink>
            <NavLink to="/about" onClick={onClose}>About Club</NavLink>
            <NavLink to="/events" onClick={onClose}>Events</NavLink>
            <NavLink to="/event-details" onClick={onClose}>Event Schedule</NavLink>
            <NavLink to="/members" onClick={onClose}>Team &amp; Members</NavLink>
          </div>

          <div className="sidebar-group">
            <span className="sidebar-label">Community</span>
            <NavLink to="/news" onClick={onClose}>News &amp; Updates</NavLink>
            <NavLink to="/gallery" onClick={onClose}>Activity Gallery</NavLink>
            <NavLink to="/faq" onClick={onClose}>Help &amp; FAQ</NavLink>
          </div>

          <div className="sidebar-group">
            <span className="sidebar-label">Actions</span>
            <NavLink to="/register" className="sidebar-cta" onClick={onClose}>
              Register for Event
            </NavLink>
            <NavLink to="/contact" onClick={onClose}>Contact Organizers</NavLink>
            <NavLink to="/login" onClick={onClose}>
              {user?.email ? "My Account" : "Member Login"}
            </NavLink>
          </div>
        </nav>

        <div className="sidebar-footer">
          {user?.email ? (
            <Link to="/login" className="user-chip" onClick={onClose}>
              <span className="user-chip-dot" />
              <div style={{ minWidth: 0 }}>
                <strong>{user.fullName || "Member"}</strong>
                <small>{user.email}</small>
              </div>
            </Link>
          ) : (
            <div className="sidebar-note">
              <strong>Borg El Arab Tech Univ.</strong>
              <span>Faculty of Industrial Tech &amp; Energy</span>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
