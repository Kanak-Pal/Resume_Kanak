/* ==========================================
   OCEAN OF IDEAS — INTERACTIONS
========================================== */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  [...parent.querySelectorAll(selector)];

/* Scroll progress */
const progress = $("#scrollProgress");

let backToTop = null;

function updateProgress() {
  const maxScroll =
    document.documentElement.scrollHeight - window.innerHeight;

  if (progress) {
    const percentage = maxScroll > 0
      ? (window.scrollY / maxScroll) * 100
      : 0;

    progress.style.width = `${percentage}%`;
  }

  backToTop?.classList.toggle("show", window.scrollY > 500);
}

window.addEventListener("scroll", updateProgress, {
  passive: true
});

/* Mobile navigation */
const nav = $("#navLinks");
const menuToggle = $("#menuToggle");

if (nav && menuToggle) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  $$("a, button", nav).forEach(item => {
    item.addEventListener("click", () => {
      nav.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    });
  });
}

/* Reveal sections as they enter the screen */
const revealElements = $$(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}

/* Current year */
const year = $("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

/* Floating back-to-top button */
backToTop = document.createElement("button");

backToTop.className = "back-to-top";
backToTop.type = "button";
backToTop.setAttribute("aria-label", "Back to top");
backToTop.innerHTML = "↑";

document.body.appendChild(backToTop);

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

updateProgress();

/* Active navigation link based on visible section */
const sectionLinks = $$('nav a[href^="#"]');

const pageSections = sectionLinks
  .map(link => $(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sectionLinks.forEach(link => {
          const active =
            link.getAttribute("href") === `#${entry.target.id}`;

          if (active) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  pageSections.forEach(section => {
    navObserver.observe(section);
  });
}

/* Resume dialog */
const resumeDialog = $("#resumeDialog");

function openResume() {
  if (resumeDialog && !resumeDialog.open) {
    resumeDialog.showModal();
  }
}

$("#openResume")?.addEventListener("click", openResume);

$("#openResumeHero")?.addEventListener("click", openResume);

$("#closeResume")?.addEventListener("click", () => {
  resumeDialog?.close();
});

$("#closeResumeBottom")?.addEventListener("click", () => {
  resumeDialog?.close();
});

$("#printResume")?.addEventListener("click", () => {
  window.print();
});

/* Project filters */
const filterButtons = $$(".filter-btn");
const projectCards = $$(".project-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach(item => {
      const active = item === button;

      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach(card => {
      const shouldShow =
        filter === "all" ||
        card.dataset.category === filter;

      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

/* Project detail content */
const projects = {
  cnn: {
    title: "Breast Ultrasound Image Classifier",

    type: "Computer vision · Healthcare AI",

    body: "A deep-learning project using the Breast Ultrasound Images (BUSI) dataset to classify ultrasound images as benign or malignant. The workflow includes dataset preparation, image preprocessing, transfer learning with EfficientNetB0, fine-tuning and evaluation.",

    skills: [
      "Python",
      "TensorFlow",
      "CNN",
      "EfficientNetB0",
      "BUSI dataset"
    ],

    extra: "The project explores how computer vision can support research into medical-image analysis. Model predictions are experimental and are not a substitute for clinical diagnosis.",

    link: "https://github.com/Kanak-Pal/breast-cancer-cnn",

    linkText: "Explore the code on GitHub ↗"
  },

  flood: {
    title: "Flash-Flood Early Detection",

    type: "Smart India Hackathon 2026 · Team project",

    body: "A team innovation concept combining environmental sensor inputs with an application to estimate flood risk across different lead times and communicate warnings to vulnerable communities.",

    skills: [
      "IoT concept",
      "Risk prediction",
      "Community alerts",
      "Problem solving"
    ],

    extra: "Recognition: shortlisted in the top 100 at Smart India Hackathon 2026. The project received a ₹10,000 support grant from CRIEYA, MIT-ADT."
  },

  healmate: {
    title: "HealMate",

    type: "Generative AI · Healthcare application concept",

    body: "An AI-assisted healthcare application concept developed with Gemini 3 Pro. The idea explores how conversational AI can help people navigate health information through a more approachable interface.",

    skills: [
      "Gemini 3 Pro",
      "Generative AI",
      "Healthcare product thinking"
    ],

    extra: "A concept-stage project focused on exploring responsible and accessible AI-assisted experiences."
  }
};

/* Build project detail content safely */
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

/* Open project detail dialogs */
$$(".project-more").forEach(button => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];

    if (!project || !detail || !projectDialog) {
      return;
    }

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
      link.rel = "noreferrer";
      link.textContent = project.linkText;

      paragraph.appendChild(link);
      detail.appendChild(paragraph);
    }

    if (!projectDialog.open) {
      projectDialog.showModal();
    }
  });
});

/* Close project dialog */
$("#closeProject")?.addEventListener("click", () => {
  projectDialog?.close();
});

/* Click outside dialogs to close */
[resumeDialog, projectDialog].forEach(dialog => {
  if (!dialog) {
    return;
  }

  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});

/* Escape key is handled natively by dialog elements */
