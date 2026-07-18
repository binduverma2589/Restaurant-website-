// Client-side validation for the reservation form. No backend — shows a
// confirmation message on success. Wire up a real endpoint by replacing
// the block marked below.
(function () {
  const form = document.getElementById("reservationForm");
  if (!form) return;

  const confirmEl = document.getElementById("reservationConfirm");

  const validators = {
    fullName: (v) => v.trim().length >= 2 || "Please enter your full name.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Please enter a valid email address.",
    phone: (v) => /^[\d\s+()-]{7,15}$/.test(v) || "Please enter a valid phone number.",
    guests: (v) => v !== "" || "Please select a number of guests.",
    date: (v) => {
      if (!v) return "Please choose a date.";
      const chosen = new Date(v + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return chosen >= today || "Please choose a date from today onward.";
    },
    time: (v) => v !== "" || "Please choose a time."
  };

  function showError(field, message) {
    const wrapper = document.getElementById(field).closest(".form-field");
    const errorEl = document.getElementById(`err-${field}`);
    wrapper.classList.toggle("has-error", Boolean(message));
    errorEl.textContent = message === true ? "" : message || "";
  }

  function validateField(field) {
    const input = document.getElementById(field);
    const result = validators[field](input.value);
    showError(field, result === true ? "" : result);
    return result === true;
  }

  Object.keys(validators).forEach((field) => {
    const input = document.getElementById(field);
    input.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    confirmEl.textContent = "";

    const allValid = Object.keys(validators)
      .map((field) => validateField(field))
      .every(Boolean);

    if (!allValid) {
      confirmEl.style.color = "var(--chili)";
      confirmEl.textContent = "Please fix the highlighted fields.";
      return;
    }

    // ---- Replace this block with a real API call when a backend exists ----
    const data = Object.fromEntries(new FormData(form).entries());
    console.log("Reservation submitted:", data);
    // -------------------------------------------------------------------

    confirmEl.style.color = "var(--leaf)";
    confirmEl.textContent = `Thanks, ${data.fullName.split(" ")[0]} — your table for ${data.guests} on ${data.date} at ${data.time} is requested. We'll confirm by email shortly.`;
    form.reset();
  });

  const reservationSection = document.querySelector('.reservation');
  const reservationIntro = document.querySelector('.reservation__intro');
  const reservationCard = document.getElementById('reservationCard');

  function revealReservation() {
    reservationIntro?.classList.add('is-visible');
    reservationCard?.classList.add('is-visible');
  }

  if (reservationSection) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          revealReservation();
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    observer.observe(reservationSection);
  }
})();
