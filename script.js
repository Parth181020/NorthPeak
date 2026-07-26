// ============================
// Contact form validation
// ============================
// Client-side only — this is a static demo site with no backend,
// so "submit" just validates and shows a confirmation state.

const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");

const fields = {
  name: {
    input: document.getElementById("name"),
    error: document.getElementById("name-error"),
    validate: (value) => {
      if (value.trim().length === 0) return "Enter your name.";
      if (value.trim().length < 2) return "Name is too short.";
      return "";
    },
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("email-error"),
    validate: (value) => {
      const trimmed = value.trim();
      if (trimmed.length === 0) return "Enter your email.";
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(trimmed)) return "Enter a valid email address.";
      return "";
    },
  },
  message: {
    input: document.getElementById("message"),
    error: document.getElementById("message-error"),
    validate: (value) => {
      if (value.trim().length === 0) return "Tell us a little about your project.";
      if (value.trim().length < 20) return "Add a bit more detail (20 characters minimum).";
      return "";
    },
  },
};

function validateField(key) {
  const field = fields[key];
  const message = field.validate(field.input.value);
  const row = field.input.closest(".form-row");

  if (message) {
    row.classList.add("has-error");
    field.error.textContent = message;
  } else {
    row.classList.remove("has-error");
    field.error.textContent = "";
  }

  return message === "";
}

// Validate on blur so people aren't yelled at while still typing
Object.keys(fields).forEach((key) => {
  fields[key].input.addEventListener("blur", () => validateField(key));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const results = Object.keys(fields).map((key) => validateField(key));
  const allValid = results.every(Boolean);

  if (!allValid) {
    statusEl.textContent = "Please fix the errors above.";
    statusEl.classList.remove("success");
    // Move focus to the first invalid field for keyboard/screen-reader users
    const firstInvalidKey = Object.keys(fields).find((key) => {
      return fields[key].input.closest(".form-row").classList.contains("has-error");
    });
    if (firstInvalidKey) fields[firstInvalidKey].input.focus();
    return;
  }

  // No backend on this demo — simulate a successful send.
  statusEl.textContent = "Thanks — we'll be in touch within one business day.";
  statusEl.classList.add("success");
  form.reset();
});

// ============================
// Subtle reveal on scroll
// ============================
// Small, restrained motion only — sections fade/rise in once, not repeatedly.
const revealTargets = document.querySelectorAll(".services, .results, .pricing, .contact");

if ("IntersectionObserver" in window) {
  revealTargets.forEach((el) => (el.style.opacity = "0"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.transition = "opacity 0.6s ease, transform 0.6s ease";
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealTargets.forEach((el) => {
    el.style.transform = "translateY(16px)";
    observer.observe(el);
  });
}
