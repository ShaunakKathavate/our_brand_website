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

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll progress bar + header shadow
  const header = document.querySelector(".site-header");
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);
  let ticking = false;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
    if (header) header.classList.toggle("scrolled", scrollY > 8);
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // Marquee: duplicate items so the loop is seamless
  document.querySelectorAll(".marquee-track").forEach((track) => {
    [...track.children].forEach((li) => {
      const copy = li.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      track.appendChild(copy);
    });
  });

  // Count-up numbers
  const countUp = (el) => {
    const target = parseFloat(el.dataset.count);
    if (reduceMotion) { el.textContent = target; return; }
    const dur = 1400;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Scroll reveal (works on every page that uses these components)
  const revealSel = ".section-head, .card, .problem, .steps li, .tile, .why-list li, .plan, .faq-item, .case, .svc-block, .stat, .desk, .founders > *, .cta-inner, .person, .values, .contact-card, .form, .tabs";
  const groups = new Map();
  document.querySelectorAll(revealSel).forEach((el) => {
    if (el.closest(".hero")) return;
    el.classList.add("reveal");
    const siblings = groups.get(el.parentElement) || 0;
    el.style.setProperty("--d", Math.min(siblings, 6) * 0.08 + "s");
    groups.set(el.parentElement, siblings + 1);
  });

  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        el.classList.add("in");
        io.unobserve(el);
        // hand back to the element's own hover transitions once revealed
        const done = (ev) => {
          if (ev.target !== el || ev.propertyName !== "transform") return;
          el.removeEventListener("transitionend", done);
          el.classList.remove("reveal", "in");
          el.style.removeProperty("--d");
        };
        el.addEventListener("transitionend", done);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        // hero chips appear after their entrance animation
        setTimeout(() => countUp(e.target), e.target.closest(".hero") ? 900 : 0);
        cio.unobserve(e.target);
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => cio.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
    counters.forEach((el) => (el.textContent = el.dataset.count));
  }

  // Cursor-following glow on cards
  if (!reduceMotion) {
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  // Tabs (project desk)
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!dir) return;
        const next = tabs[(i + dir + tabs.length) % tabs.length];
        next.focus();
        select(next);
      });
    });
  });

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

    const fd = new FormData(form);
    const d = Object.fromEntries(fd.entries());
    const services = fd.getAll("services");
    const lines = [
      "Hi! I'd like a free online presence audit.",
      "",
      services.length ? "Interested in: " + services.join(", ") : "",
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
