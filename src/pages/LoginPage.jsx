import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  isFirebaseConfigured,
  loginWithEmail,
  logoutUser,
  subscribeToAuth
} from "../services/firebaseService";
import { isValidEmail } from "../utils/validation";
import { useLanguage } from "../context/LanguageContext";

export default function LoginPage() {
  const { t } = useLanguage();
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
    if (!isValidEmail(email)) nextErrors.email = t("errEmail");
    if (password.trim().length < 5) {
      nextErrors.password = t("errLoginPass");
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await loginWithEmail(email, password);
      setAlert({ type: "success", text: `${t("loginSuccess")} ${res.user.email}!` });
      setUser(res.user);
    } catch (err) {
      setAlert({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    setAlert({ type: "info", text: t("loggedOutInfo") });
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
          <span className="badge" style={{ marginBottom: "14px" }}>{t("portalBadge")}</span>
          <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>{t("welcomeHub")}</h1>
          <p>{t("welcomeHubDesc")}</p>
        </div>

        <div style={{ display: "grid", gap: "10px", fontSize: "0.88rem" }}>
          <div>{t("bullet1")}</div>
          <div>{t("bullet2")}</div>
          <div>{t("bullet3")}</div>
        </div>
      </div>

      <div className="login-main">
        {alert && <div className={`alert alert-${alert.type} show`} role="status">{alert.text}</div>}

        {user?.email ? (
          <div>
            <span className="badge badge-teal" style={{ marginBottom: "10px" }}>{t("signedInBadge")}</span>
            <h2 style={{ marginBottom: "8px" }}>{t("welcomeBack")}</h2>
            <p style={{ color: "var(--text-muted)", marginBottom: "20px" }}>
              {t("signedInAs")}{" "}
              <strong>{user.fullName ? `${user.fullName} (${user.email})` : user.email}</strong>.
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <Link to="/register" className="btn btn-primary">{t("heroCtaRegister")}</Link>
              <button type="button" className="btn btn-outline" onClick={handleLogout}>
                {t("signOutBtn")}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div style={{ marginBottom: "20px" }}>
              <h2 style={{ marginBottom: "4px" }}>{t("memberLoginTitle")}</h2>
              <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                {isFirebaseConfigured() ? t("fbConnected") : t("fbDemo")}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className={`form-group ${errors.email ? "has-error" : ""}`}>
                <label htmlFor="loginEmail">{t("emailAddrLabel")}</label>
                <input
                  type="email"
                  id="loginEmail"
                  placeholder={t("univEmailPh")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <span className="error-text">{errors.email || ""}</span>
              </div>

              <div className={`form-group ${errors.password ? "has-error" : ""}`}>
                <label htmlFor="loginPassword">{t("passwordIdLabel")}</label>
                <input
                  type={showPassword ? "text" : "password"}
                  id="loginPassword"
                  placeholder={t("passwordIdPh")}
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
                {t("showStudentId")}
              </label>

              <button type="submit" className="btn btn-primary" style={{ width: "100%" }} disabled={submitting}>
                {submitting ? t("signingInBtn") : t("signInBtn")}
              </button>
            </form>

            <p style={{ marginTop: "16px", fontSize: "0.88rem", color: "var(--text-muted)", textAlign: "center" }}>
              {t("notRegYet")}{" "}
              <Link to="/register" style={{ color: "var(--primary)", fontWeight: 600, textDecoration: "underline" }}>
                {t("registerHere")}
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
