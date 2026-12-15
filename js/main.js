/* ==========================================================================
   Shared Layout, Navigation, and Validation Utilities
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  highlightActiveNavLink();
  updateAuthNavBadge();
}); 

/* Toggle mobile navigation menu */
function initMobileMenu() {
  const toggleBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

/* Highlight current page in the navigation bar */
function highlightActiveNavLink() {
  const currentFile = (window.location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
  const links = document.querySelectorAll("#navLinks a");

  links.forEach((link) => {
    const href = (link.getAttribute("href") || "").replace(/\.html$/, "");
    if (href === currentFile || (currentFile === "event-details" && href === "events")) {
      link.classList.add("active");
    }
  });
}

/* Show signed-in status in the navbar Login link (subscribes once) */
function updateAuthNavBadge() {
  const authLink = document.getElementById("navAuthLink");
  if (!authLink || typeof watchAuthState !== "function") return;

  const renderBadge = (user) => {
    if (user && user.email) {
      authLink.textContent = "Account";
      authLink.title = `Signed in as ${user.email}`;
    } else {
      authLink.textContent = "Login";
      authLink.title = "Member Login";
    }
  };

  watchAuthState(renderBadge);
  window.addEventListener("batu-auth-changed", (e) => renderBadge(e.detail));
}

/* ---------- Form Validation Helpers ---------- */
function setFieldError(inputId, message) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const group = input.closest(".form-group");
  const errorEl = group ? group.querySelector(".error-text") : null;

  if (group) {
    group.classList.toggle("has-error", Boolean(message));
  }
  if (errorEl) {
    errorEl.textContent = message || "";
  }
}

function clearFormErrors(form) {
  form.querySelectorAll(".form-group").forEach((group) => {
    group.classList.remove("has-error");
    const err = group.querySelector(".error-text");
    if (err) err.textContent = "";
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function showAlert(elementId, type, text) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.className = `alert alert-${type} show`;
  el.textContent = text;
}

function hideAlert(elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;
  el.className = "alert";
  el.textContent = "";
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
