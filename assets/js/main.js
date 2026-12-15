/* YourBrand – site scripts (no libraries needed) */

/* ===== SETTINGS: change these ===== */
const SITE_CONFIG = {
  // Your WhatsApp number with country code, digits only (91 for India)
  whatsappNumber: "910000000000",
  // Optional: a Formspree form ID (https://formspree.io) to also receive enquiries by email.
  // Leave empty "" to send enquiries only through WhatsApp.
  formspreeId: ""
};
/* ================================== */

(function () {
  // Mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Free audit form -> WhatsApp (and optionally Formspree)
  const form = document.getElementById("audit-form");
  if (!form) return;
  const note = document.getElementById("form-note");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((el) => {
      const bad = el.type === "checkbox" ? !el.checked : !el.value.trim();
      el.classList.toggle("invalid", bad);
      if (bad) ok = false;
    });
    if (!ok) {
      note.textContent = "Please fill in the required fields marked *.";
      note.classList.add("error");
      return;
    }
    note.classList.remove("error");

    const d = Object.fromEntries(new FormData(form).entries());
    const lines = [
      "Hi! I'd like a free online presence audit.",
      "",
      "Name: " + d.name,
      "Business: " + d.business,
      "Phone: " + d.phone,
      "City: " + d.city,
      d.industry ? "Type of business: " + d.industry : "",
      d.website ? "Website / listing: " + d.website : "",
      d.message ? "Message: " + d.message : ""
    ].filter((l, i) => l !== "" || i === 1);

    if (SITE_CONFIG.formspreeId) {
      try {
        await fetch("https://formspree.io/f/" + SITE_CONFIG.formspreeId, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form)
        });
      } catch (err) { /* WhatsApp still works if this fails */ }
    }

    const url = "https://wa.me/" + SITE_CONFIG.whatsappNumber + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener");
    note.textContent = "Thank you! WhatsApp has opened with your details. Just press send.";
  });
})();
