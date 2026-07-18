// Shows the scroll-to-top button after the user scrolls past the hero.
(function () {
  const btn = document.getElementById("scrollTopBtn");

  window.addEventListener(
    "scroll",
    () => {
      btn.classList.toggle("visible", window.scrollY > window.innerHeight * 0.6);
    },
    { passive: true }
  );

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
