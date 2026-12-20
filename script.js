document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic time-based greeting & current year
  const greetingEl = document.getElementById("greetingText");
  const yearEl = document.getElementById("year");
  const hour = new Date().getHours();

  if (greetingEl) {
    if (hour < 12) {
      greetingEl.textContent = "Good morning — Welcome";
    } else if (hour < 18) {
      greetingEl.textContent = "Good afternoon — Welcome";
    } else {
      greetingEl.textContent = "Good evening — Welcome";
    }
  }

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Dark Mode / Light Mode toggle using classList.toggle
  const themeToggle = document.getElementById("themeToggle");
  const htmlEl = document.documentElement;

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = htmlEl.classList.toggle("dark-mode");
      htmlEl.setAttribute("data-theme", isDark ? "dark" : "light");
      themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
    });
  }

  // 3. Project category filter buttons
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove("active", "btn-primary");
        b.classList.add("btn-outline-primary");
      });
      btn.classList.add("active", "btn-primary");
      btn.classList.remove("btn-outline-primary");

      projectItems.forEach((item) => {
        const matches = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("d-none", !matches);
      });
    });
  });

  // 4. Mandatory client-side contact form validation
  const contactForm = document.getElementById("contactForm");
  const feedbackEl = document.getElementById("formFeedback");

  if (contactForm && feedbackEl) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const fullName = document.getElementById("fullName").value.trim();
      const email = document.getElementById("emailAddress").value.trim();
      const message = document.getElementById("message").value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!fullName || !email || !message) {
        feedbackEl.textContent = "Please fill in your name, email address, and message.";
        feedbackEl.style.color = "#dc2626";
        return;
      }

      if (!emailPattern.test(email)) {
        feedbackEl.textContent = "Please enter a valid email address.";
        feedbackEl.style.color = "#dc2626";
        return;
      }

      feedbackEl.textContent = `Thank you, ${fullName}! Your message has been validated and recorded.`;
      feedbackEl.style.color = "#16a34a";
      contactForm.reset();
    });
  }
});