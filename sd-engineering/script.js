// Address that contact requests are sent to. Replace with the firm's real inbox.
const CONTACT_EMAIL = "info@sdengineering.example";

// Mobile navigation
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
if (toggle && nav) {
  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); toggle.focus(); }
  });
}

// Contact form: validates, then opens the visitor's email app with the request filled in.
// To receive submissions without an email app, point the form at a form service instead.
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
if (form && statusEl) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const required = [...form.querySelectorAll("[required]")];
    let firstInvalid = null;
    required.forEach((el) => {
      const ok = el.value.trim() !== "" && el.checkValidity();
      el.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok && !firstInvalid) firstInvalid = el;
    });
    if (firstInvalid) {
      statusEl.className = "form-status error";
      statusEl.textContent = "Add your name, a valid email and a few project details, then send again.";
      firstInvalid.focus();
      return;
    }

    const d = Object.fromEntries(new FormData(form));
    const subject = `Proposal request: ${d.type}${d.location ? ` in ${d.location}` : ""}`;
    const body = [
      `Name: ${d.name}`,
      `Email: ${d.email}`,
      d.phone ? `Phone: ${d.phone}` : null,
      d.location ? `Project location: ${d.location}` : null,
      `Type of work: ${d.type}`,
      "",
      d.message,
    ].filter((l) => l !== null).join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    statusEl.className = "form-status";
    statusEl.textContent = "Your email app should open with the request filled in. Press send there to finish.";
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
