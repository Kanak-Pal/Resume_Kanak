
/* ==========================================
   OCEAN OF IDEAS — ENHANCED INTERACTIONS
   Compatible with the existing index.html
========================================== */

"use strict";

/* ---------- Helpers ---------- */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

const prefersReducedMotion =
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- Scroll progress + back to top ---------- */

const progress = $("#scrollProgress");

const backToTop = document.createElement("button");
backToTop.className = "back-to-top";
backToTop.type = "button";
backToTop.textContent = "↑";
backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);

let scrollTicking = false;

function updateScrollEffects() {
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage = scrollableHeight > 0
    ? (window.scrollY / scrollableHeight) * 100
    : 0;

  if (progress) {
    progress.style.width = `${percentage}%`;
  }

  backToTop.classList.toggle("show", window.scrollY > 450);

  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateScrollEffects);
    scrollTicking = true;
  }
}, { passive: true });

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? "auto" : "smooth"
  });
});

updateScrollEffects();


/* ---------- Mobile navigation ---------- */

const nav = $("#navLinks");
const menuToggle = $("#menuToggle");

function closeMobileMenu() {
  if (!nav || !menuToggle) return;

  nav.classList.remove("open");

  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  menuToggle.textContent = "☰";
}

function toggleMobileMenu() {
  if (!nav || !menuToggle) return;

  const isOpen = nav.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );

  menuToggle.textContent = isOpen ? "×" : "☰";
}

menuToggle?.addEventListener("click", toggleMobileMenu);

/* Close after selecting a navigation item */
nav?.querySelectorAll("a, button").forEach(item => {
  item.addEventListener("click", closeMobileMenu);
});

/* Close when clicking outside the mobile menu */
document.addEventListener("click", event => {
  if (!nav || !menuToggle) return;

  const clickedInside =
    nav.contains(event.target) ||
    menuToggle.contains(event.target);

  if (!clickedInside) {
    closeMobileMenu();
  }
});

/* Close mobile menu with Escape */
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMobileMenu();
  }
});


/* ---------- Reveal animations ---------- */

const revealElements = $$(".reveal");

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
}


/* ---------- Current year ---------- */

const year = $("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}


/* ---------- Active navigation highlighting ---------- */

const sectionLinks = $$('nav a[href^="#"]');

const pageSections = sectionLinks
  .map(link => $(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      sectionLinks.forEach(link => {
        const isActive =
          link.getAttribute("href") === `#${entry.target.id}`;

        if (isActive) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0
  });

  pageSections.forEach(section => {
    navObserver.observe(section);
  });
}


/* ---------- Resume dialog ---------- */

const resumeDialog = $("#resumeDialog");

function openResume() {
  closeMobileMenu();

  if (resumeDialog && !resumeDialog.open) {
    resumeDialog.showModal();
  }
}

function closeResume() {
  if (resumeDialog?.open) {
    resumeDialog.close();
  }
}

$("#openResume")?.addEventListener("click", openResume);
$("#openResumeHero")?.addEventListener("click", openResume);

$("#closeResume")?.addEventListener("click", closeResume);
$("#closeResumeBottom")?.addEventListener("click", closeResume);

$("#printResume")?.addEventListener("click", () => {
  window.print();
});


/* ---------- Project filters ---------- */

const filterButtons = $$(".filter-btn");
const projectCards = $$(".project-card");

function filterProjects(selectedFilter) {
  projectCards.forEach(card => {
    const matches =
      selectedFilter === "all" ||
      card.dataset.category === selectedFilter;

    card.classList.toggle("is-hidden", !matches);
    card.setAttribute("aria-hidden", String(!matches));
  });
}

filterButtons.forEach(button => {
  button.setAttribute(
    "aria-pressed",
    String(button.classList.contains("active"))
  );

  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach(item => {
      const active = item === button;

      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    filterProjects(selectedFilter);
  });
});


/* ---------- Project information ---------- */

const projects = {
  cnn: {
    title: "Breast Ultrasound Image Classifier",
    type: "Computer vision · Healthcare AI",

    body:
      "A deep-learning project using the Breast Ultrasound Images (BUSI) dataset to classify ultrasound images as benign or malignant. The workflow includes dataset preparation, image preprocessing, transfer learning with EfficientNetB0, fine-tuning and evaluation.",

    skills: [
      "Python",
      "TensorFlow",
      "CNN",
      "EfficientNetB0",
      "BUSI dataset"
    ],

    extra:
      "The project explores how computer vision can support research into medical-image analysis. Model predictions are experimental and are not a substitute for clinical diagnosis.",

    link: "https://github.com/Kanak-Pal/breast-cancer-cnn",
    linkText: "Explore the code on GitHub ↗"
  },

  flood: {
    title: "Flash-Flood Early Detection",
    type: "Smart India Hackathon 2026 · Team project",

    body:
      "A team innovation concept combining environmental sensor inputs with an application to estimate flood risk across different lead times and communicate warnings to vulnerable communities.",

    skills: [
      "IoT concept",
      "Risk prediction",
      "Community alerts",
      "Problem solving"
    ],

    extra:
      "Recognition: shortlisted in the top 100 at Smart India Hackathon 2026. The project received a ₹10,000 support grant from CRIEYA, MIT-ADT."
  },

  healmate: {
    title: "HealMate",
    type: "Generative AI · Healthcare application concept",

    body:
      "An AI-assisted healthcare application concept developed with Gemini 3 Pro. The idea explores how conversational AI can help people navigate health information through a more approachable interface.",

    skills: [
      "Gemini 3 Pro",
      "Generative AI",
      "Healthcare product thinking"
    ],

    extra:
      "A concept-stage project focused on exploring responsible and accessible AI-assisted experiences."
  }
};


/* ---------- Project dialog ---------- */

const projectDialog = $("#projectDialog");
const detail = $("#projectDetail");

function addTextElement(parent, tag, content, className = "") {
  const element = document.createElement(tag);

  element.textContent = content;

  if (className) {
    element.className = className;
  }

  parent.appendChild(element);

  return element;
}

function openProject(projectId) {
  const project = projects[projectId];

  if (!project || !detail || !projectDialog) return;

  detail.replaceChildren();

  addTextElement(
    detail,
    "p",
    project.type,
    "resume-overline"
  );

  addTextElement(detail, "h2", project.title);
  addTextElement(detail, "p", project.body);
  addTextElement(detail, "h3", "Tools & themes");

  const chips = document.createElement("div");
  chips.className = "chips";

  project.skills.forEach(skill => {
    addTextElement(chips, "span", skill);
  });

  detail.appendChild(chips);

  addTextElement(detail, "p", project.extra);

  if (project.link) {
    const paragraph = document.createElement("p");
    const link = document.createElement("a");

    link.href = project.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = project.linkText;

    paragraph.appendChild(link);
    detail.appendChild(paragraph);
  }

  if (!projectDialog.open) {
    projectDialog.showModal();
  }
}

$$(".project-more").forEach(button => {
  button.addEventListener("click", () => {
    openProject(button.dataset.project);
  });
});

$("#closeProject")?.addEventListener("click", () => {
  projectDialog?.close();
});


/* ---------- Close dialogs by clicking backdrop ---------- */

[resumeDialog, projectDialog].forEach(dialog => {
  if (!dialog) return;

  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});


/* ---------- Keyboard and focus improvements ---------- */

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;

  if (resumeDialog?.open) {
    resumeDialog.close();
  }

  if (projectDialog?.open) {
    projectDialog.close();
  }
});


/* ---------- Initial state ---------- */

filterProjects("all");

console.log("🌊 Ocean of Ideas portfolio loaded successfully.");
