document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------------
  // 1. Dark / Light Theme Toggle (Persists across pages via localStorage)
  // ------------------------------------------------------------------------
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const rootElement = document.documentElement;

  // Check saved preference or OS preference
  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  function applyTheme(theme) {
    rootElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    }
  }

  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = rootElement.getAttribute("data-theme");
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  // ------------------------------------------------------------------------
  // 2. Project Discipline Filtering (Home Page)
  // ------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  if (filterButtons.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        // Update active button state
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const selectedFilter = btn.getAttribute("data-filter");

        // Show/hide cards based on data-tags attribute
        projectCards.forEach((card) => {
          const cardTags = card.getAttribute("data-tags").split(" ");
          if (selectedFilter === "all" || cardTags.includes(selectedFilter)) {
            card.classList.remove("hidden");
          } else {
            card.classList.add("hidden");
          }
        });
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. One-Click Email Copy (Home Page Contact Section)
  // ------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email");
      try {
        await navigator.clipboard.writeText(email);
        if (copyFeedback) {
          copyFeedback.textContent = `✓ Copied "${email}" to clipboard.`;
          setTimeout(() => {
            copyFeedback.textContent = "";
          }, 3500);
        }
      } catch (err) {
        if (copyFeedback) {
          copyFeedback.textContent = `Email: ${email}`;
        }
      }
    });
  }
});