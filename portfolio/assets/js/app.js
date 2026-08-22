import { portfolioData } from "./data.js";
import {
  renderNav,
  updateNavActive,
  createHomeSection,
  createAboutSection,
  createProjectsSection,
  createContactSection,
  createFooter
} from "./ui.js";
import { startRouter, navigate } from "./router.js";
import {
  initIntersectionAnimations,
  pageTransition,
  runAmbientGradient,
  enableCardTilt
} from "./animations.js";

const appRoot = document.getElementById("app");
const overlay = document.getElementById("transition-overlay");

let themeToggle;

const getPreferredTheme = () =>
  localStorage.getItem("theme") ||
  (window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark");

const setTheme = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
  if (themeToggle) {
    themeToggle.textContent = theme === "light" ? "Dark" : "Light";
  }
};

const toggleTheme = () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(current === "light" ? "dark" : "light");
};

const state = {
  route: "/",
  projectFilter: "All"
};

const handlers = {
  onNavigate: (path) => navigate(path),
  onToggleTheme: () => toggleTheme()
};

const header = renderNav(handlers);
themeToggle = header.querySelector('[data-role="theme-toggle"]');
setTheme(getPreferredTheme());

const main = document.createElement("main");
main.className = "main";

const homeSection = createHomeSection(portfolioData, handlers);
const aboutSection = createAboutSection(portfolioData);

const projectSection = createProjectsSection(
  portfolioData.projects,
  state.projectFilter,
  {
    onFilterChange: (filter) => {
      state.projectFilter = filter;
    },
    onProjectsRendered: (cards) => {
      enableCardTilt(cards);
      const sectionEl = cards?.[0]?.closest("section");
      if (sectionEl) initIntersectionAnimations(sectionEl);
    }
  }
);

const contactSection = createContactSection(portfolioData.contact);

const sections = {
  "/": homeSection,
  "/about": aboutSection,
  "/projects": projectSection.section,
  "/contact": contactSection
};

main.append(
  homeSection,
  aboutSection,
  projectSection.section,
  contactSection
);

const footer = createFooter();

const shell = document.createElement("div");
shell.className = "shell";
shell.append(header, main, footer);
appRoot.append(shell);

const activateSection = (path) => {
  Object.entries(sections).forEach(([key, section]) => {
    const isActive = key === path;
    section.classList.toggle("section--active", isActive);
    section.classList.toggle("section--hidden", !isActive);
    if (isActive && key === "/projects") {
      projectSection.setActiveButton?.(state.projectFilter);
      projectSection.setFilter?.(state.projectFilter);
    }
  });

  updateNavActive(header, path);
  pageTransition(overlay);
  window.scrollTo({ top: 0, behavior: "smooth" });
  requestAnimationFrame(() => initIntersectionAnimations(sections[path]));
};

startRouter((path) => {
  state.route = path;
  activateSection(path);
});

const stopGradient = runAmbientGradient();

window.addEventListener("beforeunload", () => {
  if (typeof stopGradient === "function") stopGradient();
});
