/* ==========================================================================
   Page-Specific Interactive Logic
   Handles rendering, search, filtering, modals, and form submissions.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (page === "home") initHomePage();
  if (page === "events") initEventsPage();
  if (page === "event-details") initEventDetailsPage();
  if (page === "members") initMembersPage();
  if (page === "news") initNewsPage();
  if (page === "gallery") initGalleryPage();
  if (page === "register") initRegisterPage();
  if (page === "contact") initContactPage();
  if (page === "faq") initFaqPage();
  if (page === "login") initLoginPage();
});

/* ---------- 1. Home Page ---------- */
function initHomePage() {
  const eventsContainer = document.getElementById("homeEventsGrid");
  const newsContainer = document.getElementById("homeNewsGrid");

  if (eventsContainer) {
    eventsContainer.innerHTML = CLUB_DATA.events
      .slice(0, 3)
      .map(createEventCardHtml)
      .join("");
  }

  if (newsContainer) {
    newsContainer.innerHTML = CLUB_DATA.news
      .slice(0, 3)
      .map(
        (item) => `
        <article class="card">
          <div class="card-meta">
            <span class="badge badge-accent">${escapeHtml(item.category)}</span>
            <span>${escapeHtml(item.date)}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.summary)}</p>
          <div class="card-footer">
            <a class="btn btn-outline btn-sm" href="news.html">Read News</a>
          </div>
        </article>`
      )
      .join("");
  }
}

/* ---------- 2. Events Page ---------- */
function createEventCardHtml(ev) {
  return `
    <article class="card">
      <div class="card-meta">
        <span class="badge">${escapeHtml(ev.category)}</span>
        <span>${escapeHtml(ev.date)}</span>
      </div>
      <h3>${escapeHtml(ev.title)}</h3>
      <p>${escapeHtml(ev.summary)}</p>
      <div class="card-meta">
        <span>Location: ${escapeHtml(ev.location)}</span>
        <span>Seats: ${ev.seats}</span>
      </div>
      <div class="card-footer">
        <a class="btn btn-outline btn-sm" href="event-details.html?id=${encodeURIComponent(ev.id)}">Details</a>
        <a class="btn btn-primary btn-sm" href="register.html?event=${encodeURIComponent(ev.id)}">Register</a>
      </div>
    </article>`;
}

function initEventsPage() {
  const grid = document.getElementById("eventsGrid");
  if (!grid) return;
  const searchInput = document.getElementById("eventSearch");
  const filterGroup = document.querySelector(".filter-group");
  const filterButtons = document.querySelectorAll("[data-event-filter]");
  let activeCategory = "All";

  function render() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const selected = activeCategory.trim().toLowerCase();
    const filtered = CLUB_DATA.events.filter((ev) => {
      const category = (ev.category || "").trim().toLowerCase();
      const matchesCategory = selected === "all" || category === selected;
      const matchesQuery =
        !query ||
        ev.title.toLowerCase().includes(query) ||
        ev.location.toLowerCase().includes(query) ||
        ev.summary.toLowerCase().includes(query) ||
        category.includes(query);
      return matchesCategory && matchesQuery;
    });

    grid.innerHTML = filtered.length
      ? filtered.map(createEventCardHtml).join("")
      : `<div class="empty-state" style="grid-column: 1 / -1;">No events match your search.</div>`;
  }

  if (filterGroup) {
    filterGroup.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-event-filter]");
      if (!btn) return;
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.getAttribute("data-event-filter") || "All";
      render();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", render);
    searchInput.addEventListener("search", render);
  }
  render();
}

/* ---------- 3. Event Details Page ---------- */
function initEventDetailsPage() {
  const container = document.getElementById("eventDetailsContainer");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const eventId = params.get("id") || CLUB_DATA.events[0].id;
  const ev = CLUB_DATA.events.find((item) => item.id === eventId) || CLUB_DATA.events[0];

  const agendaItems = ev.agenda.map((step) => `<li>• ${escapeHtml(step)}</li>`).join("");

  container.innerHTML = `
    <div class="card">
      <div class="card-meta">
        <span class="badge">${escapeHtml(ev.category)}</span>
        <span>Date: ${escapeHtml(ev.date)}</span>
        <span>Time: ${escapeHtml(ev.time)}</span>
      </div>
      <h2>${escapeHtml(ev.title)}</h2>
      <p>${escapeHtml(ev.description)}</p>
      <div class="grid-2" style="margin-top: 8px;">
        <div>
          <strong>Location:</strong> ${escapeHtml(ev.location)}<br />
          <strong>Speaker:</strong> ${escapeHtml(ev.speaker)}<br />
          <strong>Available Seats:</strong> ${ev.seats}
        </div>
        <div>
          <strong>Session Agenda:</strong>
          <ul style="margin-top: 6px; color: var(--text-muted);">${agendaItems}</ul>
        </div>
      </div>
      <div class="card-footer">
        <a class="btn btn-primary" href="register.html?event=${encodeURIComponent(ev.id)}">Register for This Event</a>
        <a class="btn btn-outline" href="events.html">Back to All Events</a>
      </div>
    </div>`;
}

/* ---------- 4. Members Page ---------- */
function initMembersPage() {
  const grid = document.getElementById("membersGrid");
  if (!grid) return;
  const searchInput = document.getElementById("memberSearch");
  const filterButtons = document.querySelectorAll("[data-member-filter]");
  let activeTrack = "All";

  function render() {
    const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
    const filtered = CLUB_DATA.members.filter((m) => {
      const matchesTrack = activeTrack === "All" || m.track === activeTrack;
      const matchesQuery =
        m.name.toLowerCase().includes(query) ||
        m.role.toLowerCase().includes(query) ||
        m.bio.toLowerCase().includes(query);
      return matchesTrack && matchesQuery;
    });

    grid.innerHTML = filtered.length
      ? filtered
        .map(
          (m) => `
        <article class="card">
          <div class="member-top">
            <div class="avatar">${escapeHtml(m.initials)}</div>
            <div>
              <h3>${escapeHtml(m.name)}</h3>
              <span class="badge">${escapeHtml(m.role)}</span>
            </div>
          </div>
          <p>${escapeHtml(m.bio)}</p>
          <div class="card-meta">
            <span>Track: ${escapeHtml(m.track)}</span>
            <span>${escapeHtml(m.level)}</span>
          </div>
        </article>`
        )
        .join("")
      : `<div class="empty-state" style="grid-column: 1 / -1;">No members found matching your search.</div>`;
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeTrack = btn.dataset.memberFilter;
      render();
    });
  });

  if (searchInput) searchInput.addEventListener("input", render);
  render();
}

/* ---------- 5. News Page ---------- */
function initNewsPage() {
  const grid = document.getElementById("newsGrid");
  if (!grid) return;
  const filterButtons = document.querySelectorAll("[data-news-filter]");
  let activeCategory = "All";

  function render() {
    const filtered = CLUB_DATA.news.filter(
      (n) => activeCategory === "All" || n.category === activeCategory
    );

    grid.innerHTML = filtered
      .map(
        (n) => `
      <article class="card">
        <div class="card-meta">
          <span class="badge badge-accent">${escapeHtml(n.category)}</span>
          <span>${escapeHtml(n.date)}</span>
        </div>
        <h3>${escapeHtml(n.title)}</h3>
        <p>${escapeHtml(n.summary)}</p>
        <p style="font-size: 0.9rem; color: var(--text);">${escapeHtml(n.content)}</p>
      </article>`
      )
      .join("");
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.newsFilter;
      render();
    });
  });

  render();
}

/* ---------- 6. Gallery Page & Lightbox Modal ---------- */
function initGalleryPage() {
  const grid = document.getElementById("galleryGrid");
  const filterButtons = document.querySelectorAll("[data-gallery-filter]");
  const modal = document.getElementById("galleryModal");
  if (!grid || !modal) return;
  const modalTitle = document.getElementById("modalTitle");
  const modalCaption = document.getElementById("modalCaption");
  const modalPreview = document.getElementById("modalPreview");
  const closeBtn = document.getElementById("modalClose");
  let activeCategory = "All";

  function render() {
    const filtered = CLUB_DATA.gallery.filter(
      (item) => activeCategory === "All" || item.category === activeCategory
    );

    grid.innerHTML = filtered
      .map(
        (item, index) => `
      <article class="card">
        <div class="gallery-thumb" style="background: ${item.color};" data-gallery-index="${index}">
          <span style="font-size: 1.05rem;">${escapeHtml(item.title)}</span>
          <small style="opacity: 0.9; margin-top: 6px;">${escapeHtml(item.date)}</small>
        </div>
        <div class="card-meta">
          <span class="badge">${escapeHtml(item.category)}</span>
        </div>
        <p>${escapeHtml(item.caption)}</p>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".gallery-thumb").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const idx = Number(thumb.dataset.galleryIndex);
        const item = filtered[idx];
        modalTitle.textContent = item.title;
        modalCaption.textContent = `${item.date} — ${item.caption}`;
        modalPreview.style.background = item.color;
        modalPreview.textContent = item.category;
        modal.classList.add("open");
      });
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.galleryFilter;
      render();
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      modal.classList.remove("open");
    }
  });

  render();
}

/* ---------- 7. Event Registration Page (Firestore) ---------- */
function initRegisterPage() {
  const form = document.getElementById("registrationForm");
  const eventSelect = document.getElementById("regEvent");
  if (!form || !eventSelect) return;

  // Populate event dropdown from sample data
  CLUB_DATA.events.forEach((ev) => {
    const opt = document.createElement("option");
    opt.value = ev.id;
    opt.textContent = `${ev.title} (${ev.date})`;
    eventSelect.appendChild(opt);
  });

  // Pre-select event if passed in URL (?event=...)
  const params = new URLSearchParams(window.location.search);
  const preselected = params.get("event");
  if (preselected && CLUB_DATA.events.some((e) => e.id === preselected)) {
    eventSelect.value = preselected;
  }

  renderRecentRegistrations();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearFormErrors(form);
    hideAlert("regAlert");

    const fullName = document.getElementById("regName").value.trim();
    const studentId = document.getElementById("regStudentId").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const level = document.getElementById("regLevel").value;
    const eventId = eventSelect.value;
    const notes = document.getElementById("regNotes").value.trim();

    let isValid = true;
    if (fullName.length < 3) {
      setFieldError("regName", "Please enter your full name (at least 3 characters).");
      isValid = false;
    }
    if (!/^\d{6,12}$/.test(studentId)) {
      setFieldError("regStudentId", "Student ID must be 6 to 12 digits (also used as your login password).");
      isValid = false;
    }
    if (!isValidEmail(email)) {
      setFieldError("regEmail", "Please enter a valid email address.");
      isValid = false;
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(phone)) {
      setFieldError("regPhone", "Please enter a valid phone number.");
      isValid = false;
    }
    if (!level) {
      setFieldError("regLevel", "Please select your academic level.");
      isValid = false;
    }
    if (!eventId) {
      setFieldError("regEvent", "Please select an event.");
      isValid = false;
    }

    if (!isValid) return;

    const selectedEvent = CLUB_DATA.events.find((ev) => ev.id === eventId);
    const eventTitle = selectedEvent ? selectedEvent.title : eventId;
    const submitBtn = form.querySelector('button[type="submit"]');

    if (submitBtn) submitBtn.disabled = true;

    try {
      const result = await saveRegistration({
        fullName,
        studentId,
        email,
        phone,
        level,
        eventId,
        eventTitle,
        notes
      });

      const modeNote =
        result.mode === "firebase"
          ? "Saved to Firebase Firestore!"
          : "Saved in Local Demo Mode (add Firebase config to sync to Firestore).";

      showAlert(
        "regAlert",
        "success",
        `Registration successful! Welcome ${fullName} to "${eventTitle}". (${modeNote})`
      );
      form.reset();
      renderRecentRegistrations();
    } catch (err) {
      showAlert("regAlert", "error", `Failed to submit registration: ${err.message}`);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

async function renderRecentRegistrations() {
  const listEl = document.getElementById("recentRegistrations");
  if (!listEl) return;

  try {
    const items = await fetchRegistrations(5);
    if (!items.length) {
      listEl.innerHTML = `<p class="section-subtitle">No registrations submitted yet.</p>`;
      return;
    }
    listEl.innerHTML = items
      .map(
        (item) => `
      <div style="padding: 12px 0; border-bottom: 1px solid var(--border);">
        <strong>${escapeHtml(item.fullName)}</strong>
        <span class="badge" style="margin-left: 8px;">${escapeHtml(item.level)}</span>
        <div style="font-size: 0.88rem; color: var(--text-muted); margin-top: 4px;">
          Event: ${escapeHtml(item.eventTitle || item.eventId)}
        </div>
      </div>`
      )
      .join("");
  } catch (err) {
    listEl.innerHTML = `<p class="section-subtitle">Unable to load registrations: ${escapeHtml(err.message)}</p>`;
  }
}

/* ---------- 8. Contact Page (Firestore) ---------- */
function initContactPage() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearFormErrors(form);
    hideAlert("contactAlert");

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    let isValid = true;
    if (name.length < 3) {
      setFieldError("contactName", "Name must be at least 3 characters.");
      isValid = false;
    }
    if (!isValidEmail(email)) {
      setFieldError("contactEmail", "Please enter a valid email address.");
      isValid = false;
    }
    if (subject.length < 3) {
      setFieldError("contactSubject", "Please enter a subject.");
      isValid = false;
    }
    if (message.length < 10) {
      setFieldError("contactMessage", "Message must be at least 10 characters.");
      isValid = false;
    }

    if (!isValid) return;

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const result = await saveContactMessage({ name, email, subject, message });
      const modeNote =
        result.mode === "firebase"
          ? "Saved to Firebase Firestore!"
          : "Saved in Local Demo Mode.";
      showAlert(
        "contactAlert",
        "success",
        `Thank you, ${name}! Your message has been sent. (${modeNote})`
      );
      form.reset();
    } catch (err) {
      showAlert("contactAlert", "error", `Error sending message: ${err.message}`);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
}

/* ---------- 9. FAQ Page Accordion ---------- */
function initFaqPage() {
  const container = document.getElementById("faqList");
  if (!container) return;

  container.innerHTML = CLUB_DATA.faqs
    .map(
      (item, idx) => `
    <div class="faq-item ${idx === 0 ? "open" : ""}">
      <button type="button" class="faq-question" aria-expanded="${idx === 1}">
        <span>${escapeHtml(item.q)}</span>
        <span class="faq-icon">${idx === 0 ? "−" : "+"}</span>
      </button>
      <div class="faq-answer">${escapeHtml(item.a)}</div>
    </div>`
    )
    .join("");

  container.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const isOpen = btn.parentElement.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
      const icon = btn.querySelector(".faq-icon");
      if (icon) icon.textContent = isOpen ? "−" : "+";
    });
  });
}

/* ---------- 10. Member Login Page (Email + Student ID) ---------- */
function initLoginPage() {
  const loginForm = document.getElementById("loginForm");
  const authFormsBox = document.getElementById("authFormsBox");
  const signedInBox = document.getElementById("signedInBox");
  const signedInEmail = document.getElementById("signedInEmail");
  const logoutBtn = document.getElementById("logoutBtn");
  const modeBanner = document.getElementById("firebaseModeBanner");
  const togglePassword = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("loginPassword");

  if (!loginForm || !authFormsBox || !signedInBox) return;

  if (togglePassword && passwordInput) {
    togglePassword.addEventListener("change", () => {
      passwordInput.type = togglePassword.checked ? "text" : "password";
    });
  }

  if (modeBanner) {
    modeBanner.textContent = isFirebaseConfigured()
      ? "Connected to Firebase Cloud Firestore & Authentication."
      : "Running in Local Demo Mode. Add your Firebase keys in js/firebase-config.js to enable live cloud sync.";
    modeBanner.classList.add("show");
  }

  function refreshView(user) {
    if (user && user.email) {
      authFormsBox.style.display = "none";
      signedInBox.style.display = "block";
      signedInEmail.textContent = user.fullName ? `${user.fullName} (${user.email})` : user.email;
    } else {
      authFormsBox.style.display = "block";
      signedInBox.style.display = "none";
    }
  }

  watchAuthState(refreshView);

  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearFormErrors(loginForm);
    hideAlert("authAlert");
    const email = document.getElementById("loginEmail").value.trim();
    const password = passwordInput.value.trim();

    let valid = true;
    if (!isValidEmail(email)) {
      setFieldError("loginEmail", "Enter a valid email address.");
      valid = false;
    }
    if (password.length < 5) {
      setFieldError("loginPassword", "Please enter your Student ID (at least 5 characters).");
      valid = false;
    }
    if (!valid) return;

    const submitBtn = loginForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const res = await loginWithEmail(email, password);
      showAlert("authAlert", "success", `Signed in successfully as ${res.user.email}!`);
      refreshView(res.user);
    } catch (err) {
      showAlert("authAlert", "error", err.message);
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await logoutUser();
      showAlert("authAlert", "info", "You have signed out.");
      refreshView(null);
    });
  }
}
