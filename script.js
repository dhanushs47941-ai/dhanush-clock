const timeElement = document.getElementById("time");
const periodElement = document.getElementById("period");
const dayElement = document.getElementById("day");
const dateElement = document.getElementById("date");
const themeToggle = document.getElementById("themeToggle");
const formatButtons = [...document.querySelectorAll(".format-option")];

const savedFormat = localStorage.getItem("clock-format") || "12";
const savedTheme = localStorage.getItem("clock-theme");
let hourFormat = savedFormat;

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  document.querySelector('meta[name="theme-color"]').setAttribute("content", theme === "dark" ? "#050816" : "#edf3ff");
  localStorage.setItem("clock-theme", theme);
}

function applyFormat(format) {
  hourFormat = format;
  localStorage.setItem("clock-format", format);
  formatButtons.forEach((button) => {
    const active = button.dataset.format === format;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  updateClock();
}

function updateClock() {
  const now = new Date();
  const use12Hour = hourFormat === "12";
  timeElement.textContent = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: use12Hour
  });
  periodElement.textContent = now.toLocaleTimeString([], { hour: "numeric", hour12: true }).includes("AM") ? "AM" : "PM";
  periodElement.classList.toggle("hidden", !use12Hour);
  dayElement.textContent = now.toLocaleDateString([], { weekday: "long" });
  dateElement.textContent = now.toLocaleDateString([], { month: "long", day: "numeric", year: "numeric" });
}

formatButtons.forEach((button) => button.addEventListener("click", () => applyFormat(button.dataset.format)));
themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

applyTheme(savedTheme || "dark");
applyFormat(hourFormat);
setInterval(updateClock, 1000);
