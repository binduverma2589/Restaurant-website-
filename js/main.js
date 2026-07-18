// General page setup.
(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Smooth scroll for in-page anchor links (fallback for browsers that
  // ignore the CSS `scroll-behavior` property).
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (event) {
      const targetId = this.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Hero sliding word animation
  const tandoorWords = ["Lit.", "Fresh.", "Authentic.", "Smoky."];
  const thaliWords = ["Full.", "Delicious.", "Traditional.", "Royal."];
  const tandoorEl = document.getElementById("tandoorWord");
  const thaliEl = document.getElementById("thaliWord");
  let tandoorIndex = 0;
  let thaliIndex = 0;

  function updateWord(element, words, index) {
    const nextIndex = (index + 1) % words.length;
    const next = document.createElement("span");
    next.textContent = words[nextIndex];
    next.className = "word";
    next.style.opacity = "0";
    next.style.transform = "translateY(100%)";

    const parent = element.parentNode;
    parent.appendChild(next);

    requestAnimationFrame(() => {
      element.style.transform = "translateY(-100%)";
      element.style.opacity = "0";
      next.style.transform = "translateY(0)";
      next.style.opacity = "1";
    });

    setTimeout(() => {
      if (element.parentNode) element.remove();
    }, 400);

    return nextIndex;
  }

  setInterval(() => {
    tandoorIndex = updateWord(tandoorEl, tandoorWords, tandoorIndex);
    thaliIndex = updateWord(thaliEl, thaliWords, thaliIndex);
  }, 2200);

  // Parallax motion for subtle luxury effect
  const hero = document.querySelector(".hero");
  window.addEventListener("mousemove", (event) => {
    if (!hero) return;
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    hero.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });
})();
