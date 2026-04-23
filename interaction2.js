function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(250, 248, 246);
}

function preload() {
  mySound = loadSound("a2_assets/sound/base-music-no-effect.wav");
  hoverSound = loadSound("a2_assets/sound/hover-cta-sound.wav");
  clickOpenSound = loadSound("a2_assets/sound/click_open_menu.wav");
  clickCloseSound = loadSound("a2_assets/sound/click_close_menu.wav");
}

function initMenuButton() {
  const menuButton = document.querySelector(".button-menu");
  if (!menuButton) return;

  menuButton.addEventListener("click", () => {
    // Start the audio engine (required by browsers)
    userStartAudio();

    // Toggle the class and save the result (true if added, false if removed)
    const isNowClose = menuButton.classList.toggle("is-close");

    if (isNowClose) {
      clickCloseSound.stop(); // Stop just in case it's already playing
      clickCloseSound.setVolume(0.5); // Increased from 0.1 so you can hear it!
      clickCloseSound.play();

      // Save state so next page knows
      sessionStorage.setItem("menuState", "closed");

      // Small delay so sound/animation can play
      setTimeout(() => {
        window.location.href = "index.html";
      }, 300);

    } else {
  // OPEN state
  clickOpenSound.stop();
  clickOpenSound.setVolume(0.5);
  clickOpenSound.play();

  sessionStorage.setItem("menuState", "open");

  setTimeout(() => {
    window.location.href = "about.html";
  }, 300);
}
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMenuButton();
});