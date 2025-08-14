function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}
document.addEventListener("DOMContentLoaded", () => {
  const themeToggleBtn = document.getElementById("theme-toggle");
  const toggleIcon = document.querySelector(".toggle-icon");

  // Load saved theme
  const savedTheme = localStorage.getItem("theme") || "light";
  document.body.classList.add(savedTheme + "-theme");
  toggleIcon.textContent = savedTheme === "dark" ? "🌙" : "🌞";

  themeToggleBtn.addEventListener("click", () => {
    if (document.body.classList.contains("light-theme")) {
      document.body.classList.remove("light-theme");
      document.body.classList.add("dark-theme");
      toggleIcon.textContent = "🌙";
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-theme");
      document.body.classList.add("light-theme");
      toggleIcon.textContent = "🌞";
      localStorage.setItem("theme", "light");
    }
  });
});
