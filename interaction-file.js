function preload() {
  mySound = loadSound("a2_assets/sound/base-music-no-effect.wav");
  hoverSound = loadSound("a2_assets/sound/hover-cta-sound.wav");
  clickOpenSound = loadSound("a2_assets/sound/click_open_menu.wav");
  clickCloseSound = loadSound("a2_assets/sound/click_close_menu.wav");
  // clickSound = loadSound("a2_assets/sound/cta-click-sound.wav");
}

function initSoundButton() {
  const soundButton = document.querySelector(".sound");
  if (!soundButton) return;

  soundButton.addEventListener("click", () => {
    userStartAudio();
    soundButton.classList.toggle("is-open");

    if (soundButton.classList.contains("is-open")) {
      if (!mySound.isPlaying()) {
        mySound.setVolume(1, 0.05);
        mySound.loop();
      }
    } else {
      mySound.setVolume(0,0.3); 
      setTimeout(() => {
        mySound.stop();
      }, 300);
    }
  });
}

function initCTAButton() {
  const ctaButton = document.querySelector(".home-link");
  if (!ctaButton) return;

  ctaButton.addEventListener("mouseenter", () => {
    userStartAudio();
    hoverSound.stop(); 
    hoverSound.setVolume(0.1); 
    hoverSound.play(); 
  });

  ctaButton.addEventListener("mouseleave", () => {
    hoverSound.setVolume(0, 0.3);
  });
}
initCTAButton(); 
initSoundButton();

function initMenuButton() {
  const menuButton = document.querySelector(".button-menu");
  if (!menuButton) return;

  menuButton.addEventListener("click", () => {
    // Start the audio engine (required by browsers)
    userStartAudio();

    // Toggle the class and save the result (true if added, false if removed)
    const isNowOpen = menuButton.classList.toggle("is-open");

    if (isNowOpen) {
      // It is OPEN: play the open sound
      clickOpenSound.stop(); // Stop just in case it's already playing
      clickOpenSound.setVolume(0.5); // Increased from 0.1 so you can hear it!
      clickOpenSound.play();

      // Save state so next page knows
      sessionStorage.setItem("menuState", "open");

      // Small delay so sound/animation can play
      setTimeout(() => {
        window.location.href = "about.html";
      }, 300);

    } else {
      // It is CLOSED: play the close sound
      clickCloseSound.stop();
      clickCloseSound.setVolume(0.5); // Increased volume for testing
      clickCloseSound.play();

      sessionStorage.setItem("menuState", "closed");

      setTimeout(() => {
        window.history.back();
      }, 300);
    }
  });
}

initMenuButton();

let overallImageScaleTween = null;

function setup() {
  createCanvas(windowWidth, windowHeight);
  initOverallImageScrollAnimation();
}


function draw() {
  background(250, 248, 246);
//   drawGuideGrid(12, 12, 64, 16);
}

// function drawGuideGrid(cols, rows, margin, gutterSize) {
//   const gridW = width - margin * 2;
//   const gridH = height - margin * 2;
//   if (gridW <= 0 || gridH <= 0) return;
//   const cellW = (gridW - gutterSize * (cols - 1)) / cols;
//   const cellH = (gridH - gutterSize * (rows - 1)) / rows;
//   if (cellW <= 0 || cellH <= 0) return;
//   push();
//   noFill();
//   stroke(255, 0, 0, 26);
//   strokeWeight(1);
//   for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) rect(margin + c * (cellW + gutterSize), margin + r * (cellH + gutterSize), cellW, cellH);
//   pop();
// }

function initOverallImageScrollAnimation() {
  if (!window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  if (overallImageScaleTween) {
    if (overallImageScaleTween.scrollTrigger) overallImageScaleTween.scrollTrigger.kill();
    overallImageScaleTween.kill();
  }

  gsap.set(".overall-image", { scale: 0.8 });

  overallImageScaleTween = gsap.to(".overall-image", {
    scale: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: 1
    }
  });

// NOTE RIGHT
gsap.fromTo("#note-right", 
  { opacity: 0.8 }, // STARTING STATE
  { 
    opacity: 1,   // ENDING STATE
    scrollTrigger: {
      trigger: "#note-right",
      start: "top 35%", 
      end: "+=3200", 
      pin: true, 
      
      // scrub: true ties the animation to your scroll bar. 
      // It will slowly fade from 0 to 1 over the 3200px scroll distance.
      scrub: true, 
      markers: false, 
    }
});

// NOTE LEFT
gsap.fromTo("#note-left", 
  { opacity: 0.8 }, // STARTING STATE
  { 
    opacity: 1,   // ENDING STATE
    scrollTrigger: {
      trigger: "#note-left",
      start: "top 70%", 
      end: "+=2200", 
      pin: true, 
      
      // scrub: true ties the animation to your scroll bar.
      scrub: true, 
      markers: false, 
    }
});

  let logoAndButtonTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: "#logo",
      start: "top 20%", 
      // We increased the end distance to 400px to give you enough 
      // scrolling room for BOTH the logo fade and the button fade
      end: "+=980", 
      pin: true, 
      scrub: true, // Ties both animations smoothly to the scrollbar
      markers: false 
    }
  });

  // 1st Animation: Fade in the logo
  logoAndButtonTimeline.fromTo("#logo", 
    { opacity: 0 }, 
    { opacity: 1, ease: "none" }
  )
  // 2nd Animation: Fade in the button right AFTER the logo reaches 100%
  .fromTo(".home-link", 
    { 
      autoAlpha: 0 // autoAlpha sets opacity to 0 AND makes it unclickable
    }, 
    { 
      autoAlpha: 1, // Fades to 100% and becomes clickable
      ease: "none" 
    }
  );

  ScrollTrigger.create({
  start: 1,
  end: "max",
  onUpdate: (self) => {
    if (self.scroll() > 0) {
      gsap.to(".scroll-navigation", {
        opacity: 0,
        duration: 0.3,
        overwrite: "auto"
      });
    } else {
      gsap.to(".scroll-navigation", {
        opacity: 1,
        duration: 0.3,
        overwrite: "auto"
      });
    }
  }
});
}



function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}


