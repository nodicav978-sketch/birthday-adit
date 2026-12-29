const opening = document.getElementById("opening");
const siteShell = document.getElementById("siteShell");
const openSurprise = document.getElementById("openSurprise");
const gift = document.getElementById("gift");
const birthdayMusic = document.getElementById("birthdayMusic");
const musicPlay = document.getElementById("musicPlay");
const musicMute = document.getElementById("musicMute");
const musicStatus = document.getElementById("musicStatus");
const equalizer = document.getElementById("equalizer");
const confettiCanvas = document.getElementById("confettiCanvas");
const ctx = confettiCanvas.getContext("2d");

function sizeCanvas(canvas) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(canvas.clientWidth * ratio);
  canvas.height = Math.floor(canvas.clientHeight * ratio);
  const context = canvas.getContext("2d");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  return context;
}

function initParticles(canvasId, color = "215,25,32", count = 35) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const context = sizeCanvas(canvas);
  const particles = [];
  const reset = () => {
    particles.length = 0;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.clientWidth,
        y: Math.random() * canvas.clientHeight,
        r: Math.random() * 1.7 + .4,
        vy: Math.random() * .25 + .08,
        vx: (Math.random() - .5) * .12,
        alpha: Math.random() * .55 + .15
      });
    }
  };
  reset();
  function draw() {
    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    particles.forEach(p => {
      p.y -= p.vy;
      p.x += p.vx;
      if (p.y < -5) { p.y = canvas.clientHeight + 5; p.x = Math.random() * canvas.clientWidth; }
      context.beginPath();
      context.fillStyle = `rgba(${color},${p.alpha})`;
      context.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      context.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
  canvas.addEventListener ? null : null;
}

initParticles("openingParticles", "215,25,32", 45);
initParticles("heroParticles", "215,25,32", 28);
initParticles("finalParticles", "255,255,255", 24);

function resizeAll() {
  ["openingParticles", "heroParticles", "finalParticles"].forEach(id => {
    const canvas = document.getElementById(id);
    if (canvas) sizeCanvas(canvas);
  });
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeAll);
resizeAll();

function updateMusicUI(playing) {
  musicPlay.classList.toggle("playing", playing);
  equalizer.classList.toggle("active", playing);
  musicStatus.textContent = playing ? "MUSIC PLAYING" : "MUSIC PAUSED";
  musicPlay.setAttribute("aria-label", playing ? "Jeda musik" : "Putar musik");
  musicPlay.title = playing ? "Pause" : "Play";
}

async function playMusic() {
  try {
    await birthdayMusic.play();
    updateMusicUI(true);
  } catch (error) {
    musicStatus.textContent = "TAP PLAY";
    updateMusicUI(false);
  }
}

function pauseMusic() {
  birthdayMusic.pause();
  updateMusicUI(false);
}

musicPlay.addEventListener("click", () => {
  if (birthdayMusic.paused) playMusic();
  else pauseMusic();
});

musicMute.addEventListener("click", () => {
  birthdayMusic.muted = !birthdayMusic.muted;
  musicMute.textContent = birthdayMusic.muted ? "UNMUTE" : "MUTE";
  musicMute.setAttribute("aria-label", birthdayMusic.muted ? "Unmute musik" : "Mute musik");
});
birthdayMusic.addEventListener("ended", () => updateMusicUI(false));

let confettiPieces = [];
function confettiBurst(amount = 130) {
  confettiPieces = [];
  const centerX = window.innerWidth / 2;
  for (let i = 0; i < amount; i++) {
    confettiPieces.push({
      x: centerX + (Math.random() - .5) * 180,
      y: window.innerHeight * .42,
      vx: (Math.random() - .5) * 9,
      vy: Math.random() * -8 - 2,
      gravity: .16 + Math.random() * .07,
      size: Math.random() * 7 + 4,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - .5) * .25,
      color: Math.random() > .5 ? "#d71920" : "#ffffff"
    });
  }
  animateConfetti();
}

function animateConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach(p => {
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.spin;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * .55);
    ctx.restore();
  });
  confettiPieces = confettiPieces.filter(p => p.y < window.innerHeight + 30);
  if (confettiPieces.length) requestAnimationFrame(animateConfetti);
  else ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
}

openSurprise.addEventListener("click", () => {
  gift.classList.add("open", "opening-gift");
  confettiBurst(160);
  playMusic();
  setTimeout(() => {
    opening.classList.add("closed");
    siteShell.classList.add("visible");
    document.body.style.overflow = "auto";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, 850);
});

const makeWish = document.getElementById("makeWish");
const wishMessage = document.getElementById("wishMessage");
makeWish.addEventListener("click", () => {
  document.querySelectorAll(".candle").forEach(candle => candle.classList.add("out"));
  wishMessage.classList.add("show");
  confettiBurst(150);
  makeWish.textContent = "WISH MADE";
  makeWish.disabled = true;
});

const envelope = document.getElementById("envelope");
const readLetter = document.getElementById("readLetter");
const letterPaper = document.getElementById("letterPaper");
const letterContent = document.getElementById("letterContent");
const letterText = `HALO ADIT!

HAPPY BIRTHDAY, BRO!

Selamat bertambah usia!

Semoga di umur yang baru ini kamu selalu diberikan kesehatan, kebahagiaan, kelancaran rezeki, dan kemudahan dalam setiap langkah.

Terima kasih sudah menjadi salah satu bagian dari cerita persahabatan yang penuh kenangan.

Semoga kita tetap bisa saling mendukung, berbagi cerita, bercanda, dan melewati berbagai pengalaman bersama.

Jangan terlalu serius menjalani hidup, sesekali tertawa juga penting. Tetap semangat mengejar cita-cita, jangan mudah menyerah, dan terus berkembang menjadi pribadi yang lebih baik.

Ingat, perjalanan masih panjang. Banyak hal hebat yang masih menunggu untuk kita perjuangkan.

Semoga semua harapan baikmu bisa tercapai satu per satu.

Sekali lagi, HAPPY BIRTHDAY, ADIT!

Salam persahabatan,

assaqof`;

let typingTimer = null;
function typeLetter() {
  clearInterval(typingTimer);
  letterContent.textContent = "";
  let index = 0;
  typingTimer = setInterval(() => {
    letterContent.textContent += letterText[index] || "";
    index++;
    if (index >= letterText.length) clearInterval(typingTimer);
  }, 14);
}

readLetter.addEventListener("click", () => {
  envelope.classList.add("open");
  letterPaper.classList.add("open");
  readLetter.style.opacity = "0";
  readLetter.style.pointerEvents = "none";
  typeLetter();
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: .16 });
document.querySelectorAll(".reveal").forEach(element => sectionObserver.observe(element));

const sections = [...document.querySelectorAll("main .section")];
const navItems = [...document.querySelectorAll(".nav-links a")];
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navItems.forEach(item => item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-35% 0px -55%", threshold: 0 });
sections.forEach(section => navObserver.observe(section));

document.getElementById("replaySurprise").addEventListener("click", () => {
  pauseMusic();
  opening.classList.remove("closed");
  siteShell.classList.remove("visible");
  document.body.style.overflow = "hidden";
  gift.classList.remove("open", "opening-gift");
  envelope.classList.remove("open");
  letterPaper.classList.remove("open");
  readLetter.style.opacity = "";
  readLetter.style.pointerEvents = "";
  clearInterval(typingTimer);
  letterContent.textContent = "";
  document.querySelectorAll(".candle").forEach(candle => candle.classList.remove("out"));
  wishMessage.classList.remove("show");
  makeWish.textContent = "MAKE A WISH";
  makeWish.disabled = false;
  window.scrollTo({ top: 0, behavior: "instant" });
});

document.body.style.overflow = "hidden";
