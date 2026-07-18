// Renders menu cards into #menuGrid and handles tab switching.
(function () {
  const grid = document.getElementById("menuGrid");
  const tabs = document.querySelectorAll(".menu__tab");

  function renderCategory(categoryKey) {
    const items = menu[categoryKey] || [];
    grid.innerHTML = items
      .map(
        (item, index) => `
        <div class="menu-card" style="animation-delay:${index * 60}ms">
          <div class="menu-card__image">
            <img src="${item.image}" alt="${item.name}" loading="lazy">
            <span class="menu-card__tag ${item.veg ? "menu-card__tag--veg" : "menu-card__tag--nonveg"}">
              ${item.veg ? "Veg" : "Non-Veg"}
            </span>
          </div>
          <div class="menu-card__content">
            <h3 class="menu-card__name">${item.name}</h3>
            <p class="menu-card__desc">${item.description}</p>
            <span class="menu-card__price">₹${item.price}</span>
          </div>
        </div>
      `
      )
      .join("");
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.remove("active-tab");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active-tab");
      tab.setAttribute("aria-selected", "true");
      renderCategory(tab.dataset.target);
    });
  });

  // Initial render
  renderCategory("starters");
})();
