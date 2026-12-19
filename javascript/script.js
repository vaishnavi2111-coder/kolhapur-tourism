const slider = document.getElementById("slider");
const track = slider.querySelector(".track");
const slides = slider.querySelectorAll(".slide");
const prevBtn = slider.querySelector(".prev");
const nextBtn = slider.querySelector(".next");
const dotsBox = slider.querySelector(".dots");

let index = 0;
let timer;

// create one dot per slide
slides.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", "Go to image " + (i + 1));
  dot.addEventListener("click", () => { goTo(i); restartAutoplay(); });
  dotsBox.appendChild(dot);
});
const dots = dotsBox.querySelectorAll(".dot");

function goTo(i) {
  index = (i + slides.length) % slides.length; // wraps around
  track.style.transform = "translateX(-" + index * 100 + "%)";
  dots.forEach((d, n) => d.classList.toggle("active", n === index));
}

function next() { goTo(index + 1); }
function prev() { goTo(index - 1); }

function startAutoplay() { timer = setInterval(next, 4000); }
function stopAutoplay() { clearInterval(timer); }
function restartAutoplay() { stopAutoplay(); startAutoplay(); }

nextBtn.addEventListener("click", () => { next(); restartAutoplay(); });
prevBtn.addEventListener("click", () => { prev(); restartAutoplay(); });

// pause while the mouse is over the slider
slider.addEventListener("mouseenter", stopAutoplay);
slider.addEventListener("mouseleave", startAutoplay);

// keyboard arrows
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") { next(); restartAutoplay(); }
  if (e.key === "ArrowLeft") { prev(); restartAutoplay(); }
});

// touch swipe for mobile
let startX = 0;
slider.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
slider.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 50) { diff < 0 ? next() : prev(); restartAutoplay(); }
});

goTo(0);
startAutoplay();