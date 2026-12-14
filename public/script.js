const projects = {
  optob: {
    title: "OPTOB Ride",
    kicker: "SELECTED PROJECT / 01",
    description: "A web UI/UX project exploring a ride experience. The supplied Behance case study includes the project screens and design presentation.",
    discipline: "Product design · Mobility",
    url: "https://www.behance.net/gallery/246029199/OPTOB-RIDE-WEB-UIUX"
  },
  debiz: {
    title: "DEBIZ Food",
    kicker: "SELECTED PROJECT / 02",
    description: "A full prototype for a food-focused digital experience. Explore the supplied Behance presentation for the interface and prototype details.",
    discipline: "Product design · Food",
    url: "https://www.behance.net/gallery/219416041/DEBIZ-FOOD-FULL-PROTOTYPE"
  },
  ajochain: {
    title: "AJOCHAIN",
    kicker: "SELECTED PROJECT / 03",
    description: "A fintech design project. The supplied Behance case study presents the AJOCHAIN concept and its digital product design.",
    discipline: "Product design · Fintech",
    url: "https://www.behance.net/gallery/259422063/AJOCHAIN-FINTECH"
  }
};

const dialog = document.querySelector(".project-dialog");
const closeButton = document.querySelector(".dialog-close");

function showProject(key) {
  const project = projects[key];
  if (!project) return;
  document.querySelector("#dialog-title").textContent = project.title;
  document.querySelector("#dialog-kicker").textContent = project.kicker;
  document.querySelector("#dialog-description").textContent = project.description;
  document.querySelector("#dialog-discipline").textContent = project.discipline;
  const link = document.querySelector("#dialog-link");
  link.href = project.url;
  dialog.showModal();
}

document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    showProject(card.dataset.project);
  });
  card.addEventListener("keydown", (event) => {
    if (event.target !== card) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      showProject(card.dataset.project);
    }
  });
});

closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  menuToggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
  siteNav.classList.toggle("open", !open);
});
siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  siteNav.classList.remove("open");
}));

document.querySelector("#year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const startedAt = contactForm.elements.namedItem("startedAt");
  const status = document.querySelector("#contact-status");
  const submitButton = contactForm.querySelector("button[type='submit']");
  startedAt.value = String(Date.now());
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    status.textContent = "Sending your message…";
    status.className = "form-status";
    submitButton.disabled = true;
    try {
      const values = Object.fromEntries(new FormData(contactForm).entries());
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your message could not be sent. Please try again.");
      status.textContent = result.message;
      status.className = "form-status form-status-success";
      contactForm.reset();
      startedAt.value = String(Date.now());
    } catch (error) {
      status.textContent = error instanceof Error ? error.message : "Your message could not be sent. Please try again.";
      status.className = "form-status form-status-error";
    } finally {
      submitButton.disabled = false;
    }
  });
}

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealItems = document.querySelectorAll(".project-card, .practice-item, .about-mark, .about-copy");
  revealItems.forEach((item) => item.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
}
