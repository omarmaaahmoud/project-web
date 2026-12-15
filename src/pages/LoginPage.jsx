import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  isFirebaseConfigured,
  loginWithEmail,
  logoutUser,
  subscribeToAuth
} from "../services/firebaseService";
import { isValidEmail } from "../utils/validation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    return subscribeToAuth(setUser);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAlert(null);

    const nextErrors = {};
    if (!isValidEmail(email)) nextErrors.email = "Enter a valid email address.";
    if (password.trim().length < 5) {
      nextErrors.password = "Please enter your Student ID (at least 5 characters).";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await loginWithEmail(email, password);
      setAlert({ type: "success", text: `Signed in successfully as ${res.user.email}!` });
      setUser(res.user);
    } catch (err) {
      setAlert({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    setAlert({ type: "info", text: "You have signed out." });
    setUser(null);
  };

  return (
    <div className="login-split">
      <div className="login-aside">
        <div>
          <img
            src="images/fixed-society-logo.jpg"
            alt="FIXED Society Logo"
            className="login-logo-img"
          />
          <span className="badge" style={{ marginBottom: "14px" }}>FIXED Society Portal</span>
          <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>Welcome to the Student Hub</h1>
          <p>
            Sign in using the university email and Student ID you submitted on the Event Registration page.
          </p>
        </div>

        <div style={{ display: "grid", gap: "10px", fontSize: "0.88rem" }}>
          <div>• Synced live with Firebase Cloud Firestore</div>
          <div>• Instant verification via Student ID</div>
          <div>• Quick access to upcoming lab schedules</div>
        </div>
      </div>

      <div className="login-main">
        {alert && <div className={`alert alert-${alert.type} show`} role="status">{alert.text}</div>}

        {user?.email ? (
          <div>
            <span className="badge badge-teal" style={{ marginBottom: "10px" }}>Signed In</span>
            <h2 style={{ marginBottom: "8px" }}>Welcome Back!</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
              You are signed in as{" "}
              <strong>{user.fullName ? `${user.fullName} (${user.email})` : user.email}</strong>.
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <Link to="/register" className="btn btn-primary">Register for an Event</Link>
              <button type="button" className="btn btn-outline" onClick={handleLogout}>
                Sign Out
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: "20px" }}>
              <h2 style={{ marginBottom: "4px" }}>Member Login</h2>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                {isFirebaseConfigured()
                  ? "Connected to Firebase Cloud Firestore & Authentication."
                  : "Running in Local Demo Mode."}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className={`form-group ${errors.email ? "has-error" : ""}`}>
                <label htmlFor="loginEmail">Email Address *</label>
                <input
                  type="email"
                  id="loginEmail"
                  placeholder="student@batechu.edu.eg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <span className="error-text">{errors.email || ""}</span>
              </div>

              <div className={`form-group ${errors.password ? "has-error" : ""}`}>
                <label htmlFor="loginPassword">Password (Your Student ID) *</label>
                <input
                  type={showPassword ? "text" : "password"}
                  id="loginPassword"
                  placeholder="Enter your registered Student ID"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span className="error-text">{errors.password || ""}</span>
              </div>

              <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "18px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={(e) => setShowPassword(e.target.checked)}
                />
                Show Student ID
              </label>

              <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={submitting}>
                {submitting ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <p style={{ marginTop: "16px", fontSize: "0.88rem", color: "var(--text-muted)", textAlign: "center" }}>
              Haven&apos;t registered yet?{" "}
              <Link to="/register" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                Register here
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
