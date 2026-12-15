import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="workspace-footer">
      <div className="workspace-footer-top">
        <div className="footer-brand">
          <img
            src="images/fixed-society-logo.jpg"
            alt="FIXED Society Logo"
            className="footer-logo-img"
          />
          <div>
            <strong>FIXED Society</strong>
            <p>
              Information Technology Department — Borg El Arab Technological University.
            </p>
          </div>
        </div>
        <div className="workspace-footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/events">Events</Link>
          <Link to="/event-details">Schedule</Link>
          <Link to="/members">Members</Link>
          <Link to="/news">News</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/register">Register</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>
      <div className="workspace-footer-bottom">
        &copy; 2026 FIXED Society — Web Development I Project (React + Firebase)
      </div>
    </footer>
  );
}
