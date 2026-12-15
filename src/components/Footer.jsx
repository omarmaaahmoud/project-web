import { Link } from "react-router-dom";

export default function Footer() {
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
              <strong style={{ color: "var(--text)", fontSize: "1rem" }}>FIXED Society</strong>
              <p style={{ marginTop: "4px", fontSize: "0.84rem" }}>
                Information Technology Department — Borg El Arab Technological University.
              </p>
            </div>
          </div>

          <div className="footer-col">
            <h4>Discover</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/events">Events</Link>
            <Link to="/event-details">Schedule</Link>
          </div>

          <div className="footer-col">
            <h4>Community</h4>
            <Link to="/members">Members</Link>
            <Link to="/news">News</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/faq">FAQ</Link>
          </div>

          <div className="footer-col">
            <h4>Portal</h4>
            <Link to="/register">Register</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/login">Member Login</Link>
          </div>
        </div>

        <div className="workspace-footer-bottom">
          &copy; 2026 FIXED Society. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
