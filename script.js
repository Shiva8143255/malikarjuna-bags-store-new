
document.addEventListener("DOMContentLoaded", function () {

  // Mobile Menu
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("active");
      menuToggle.setAttribute(
        "aria-expanded",
        mainNav.classList.contains("active")
      );
    });
  }

  // Product Colour Selection
  document.querySelectorAll(".product-card").forEach(function (card) {
    const swatches = card.querySelectorAll(".swatches span");

    swatches.forEach(function (swatch) {
      swatch.addEventListener("click", function () {
        swatches.forEach(function (item) {
          item.classList.remove("selected");
        });

        swatch.classList.add("selected");
      });
    });
  });

});
