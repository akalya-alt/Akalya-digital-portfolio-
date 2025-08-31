// Simple interactive feature: dark mode toggle

document.addEventListener("DOMContentLoaded", () => {

  const footer = document.querySelector("footer");

  const toggleBtn = document.createElement("button");

  toggleBtn.textContent = "🌙 Toggle Dark Mode";

  toggleBtn.style.marginTop = "10px";

  toggleBtn.style.padding = "8px 12px";

  toggleBtn.style.borderRadius = "6px";

  toggleBtn.style.border = "none";

  toggleBtn.style.cursor = "pointer";

  footer.appendChild(toggleBtn);

  toggleBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

  });

});