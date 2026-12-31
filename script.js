const envelope = document.getElementById("envelope");
const envelopeStage = document.getElementById("envelopeStage");
const letter = document.getElementById("letter");
const closeLetter = document.getElementById("closeLetter");
const photoPage = document.getElementById("photoPage");
const backToLetter = document.getElementById("backToLetter");
const favoritePage = document.getElementById("favoritePage");
const toFavoritePage = document.getElementById("toFavoritePage");
const finalPage = document.getElementById("finalPage");
const toFinalPage = document.getElementById("toFinalPage");
const backToPhotos = document.getElementById("backToPhotos");
const backToFavoritePhoto = document.getElementById("backToFavoritePhoto");
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let animationFrame;
let opened = false;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createBurst() {
  const colors = ["#efc8c9", "#dcbf87", "#b85c73", "#fff6e8"];
  const x = window.innerWidth * (0.24 + Math.random() * 0.52);
  const y = window.innerHeight * (0.12 + Math.random() * 0.26);

  for (let i = 0; i < 38; i += 1) {
    const angle = (Math.PI * 2 * i) / 38 + (Math.random() - 0.5) * 0.18;
    const speed = 1.2 + Math.random() * 3.1;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: 0.008 + Math.random() * 0.008,
      radius: 1 + Math.random() * 1.4,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles = particles.filter((particle) => particle.alpha > 0);
  particles.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.018;
    particle.vx *= 0.99;
    particle.alpha -= particle.decay;

    ctx.globalAlpha = Math.max(particle.alpha, 0);
    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
    ctx.fillStyle = particle.color;
    ctx.fill();
  });

  ctx.globalAlpha = 1;

  if (particles.length > 0) {
    animationFrame = requestAnimationFrame(animateFireworks);
  } else {
    cancelAnimationFrame(animationFrame);
  }
}

function launchFireworks() {
  createBurst();
  animateFireworks();
  setTimeout(createBurst, 220);
  setTimeout(createBurst, 520);
}

function openLetter() {
  if (opened) return;
  opened = true;

  envelopeStage.classList.add("opening");

  setTimeout(() => {
    envelopeStage.classList.add("closed");
    letter.classList.add("visible");
    letter.setAttribute("aria-hidden", "false");
    launchFireworks();
  }, 780);
}

function showPhotoPage() {
  letter.classList.remove("visible");
  letter.setAttribute("aria-hidden", "true");
  favoritePage.classList.remove("visible");
  favoritePage.setAttribute("aria-hidden", "true");
  finalPage.classList.remove("visible");
  finalPage.setAttribute("aria-hidden", "true");
  photoPage.classList.add("visible");
  photoPage.setAttribute("aria-hidden", "false");
}

function showLetter() {
  photoPage.classList.remove("visible");
  photoPage.setAttribute("aria-hidden", "true");
  favoritePage.classList.remove("visible");
  favoritePage.setAttribute("aria-hidden", "true");
  finalPage.classList.remove("visible");
  finalPage.setAttribute("aria-hidden", "true");
  letter.classList.add("visible");
  letter.setAttribute("aria-hidden", "false");
}

function showFinalPage() {
  photoPage.classList.remove("visible");
  photoPage.setAttribute("aria-hidden", "true");
  favoritePage.classList.remove("visible");
  favoritePage.setAttribute("aria-hidden", "true");
  finalPage.classList.add("visible");
  finalPage.setAttribute("aria-hidden", "false");
}

function showFavoritePhoto() {
  finalPage.classList.remove("visible");
  finalPage.setAttribute("aria-hidden", "true");
  photoPage.classList.remove("visible");
  photoPage.setAttribute("aria-hidden", "true");
  favoritePage.classList.add("visible");
  favoritePage.setAttribute("aria-hidden", "false");
}

function showPhotos() {
  finalPage.classList.remove("visible");
  finalPage.setAttribute("aria-hidden", "true");
  favoritePage.classList.remove("visible");
  favoritePage.setAttribute("aria-hidden", "true");
  photoPage.classList.add("visible");
  photoPage.setAttribute("aria-hidden", "false");
}

envelope.addEventListener("click", openLetter);
closeLetter.addEventListener("click", showPhotoPage);
backToLetter.addEventListener("click", showLetter);
toFavoritePage.addEventListener("click", showFavoritePhoto);
toFinalPage.addEventListener("click", showFinalPage);
backToPhotos.addEventListener("click", showPhotos);
backToFavoritePhoto.addEventListener("click", showFavoritePhoto);
