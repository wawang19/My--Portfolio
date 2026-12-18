// ===================== THEME TOGGLE =====================
const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  // Button shows the mode you will switch TO
  // Show moon in dark mode and sun in light mode
const icon = theme === "dark" ? "☾" : "☀";
const label = theme === "dark" ? "Dark" : "Light";

themeBtn.innerHTML = `
    <span class="theme-icon">${icon}</span>
    <span class="theme-label">${label}</span>
`;

themeBtn.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
);
}

let savedTheme = "dark";
try { savedTheme = localStorage.getItem("theme") || "dark"; } catch (e) {}
applyTheme(savedTheme);

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ===================== MOBILE MENU =====================
const menu = document.getElementById("nav-menu");
const menuBtn = document.getElementById("menu-toggle");

menuBtn.addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => menu.classList.remove("open"))
);

// ===================== ACTIVE NAV LINK ON SCROLL =====================
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) =>
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((section) => navObserver.observe(section));

// ===================== SCROLL REVEAL =====================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===================== FOOTER YEAR =====================
document.getElementById("year").textContent = new Date().getFullYear();
