function initMapMenuButton() {
  const menuButton = document.querySelector(".button-menu");
  if (!menuButton) return;

  menuButton.addEventListener("click", () => {
    menuButton.classList.toggle("is-close");
    window.location.href = "../about.html";
  });
}

initMapMenuButton();
