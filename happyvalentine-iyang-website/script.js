/* =====================
   SCROLL FADE ANIMATION
   (SESUAI KONDISI AWAL)
===================== */

const faders = document.querySelectorAll(".fade");

const appearOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

faders.forEach((fade) => {
  appearOnScroll.observe(fade);
});


/* =====================
   GALLERY FADE-IN
   (LEMBUT & DREAMY)
===================== */

const galleryImages = document.querySelectorAll(".gallery img");

const galleryObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "scale(1) translateY(0)";
      }
    });
  },
  {
    threshold: 0.15,
  }
);

galleryImages.forEach((img) => {
  galleryObserver.observe(img);
});


/* =====================
   BACKGROUND MUSIC
   (START 1:10 + FADE IN)
===================== */

const music = document.getElementById("bg-music");

function startMusic() {
  if (!music) return;

  music.currentTime = 70; // 1:10
  music.volume = 0;
  music.play().catch(() => {});

  let vol = 0;
  const fadeIn = setInterval(() => {
    if (vol < 0.6) {
      vol += 0.02;
      music.volume = vol;
    } else {
      clearInterval(fadeIn);
    }
  }, 100);
}

/* autoplay setelah interaksi user (browser-safe) */
window.addEventListener("click", startMusic, { once: true });
/* =====================
   AUTO FLOATING HEARTS
   FINAL VERSION
===================== */

function spawnHeartParticle() {
  const heart = document.createElement("span");
  heart.className = "heart-particle";
  heart.innerText = "♡";

  // posisi random horizontal (seluruh layar)
  const x = Math.random() * window.innerWidth;
  heart.style.left = `${x}px`;

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 3200);
}

// LOOP TERUS (RAME)
setInterval(() => {
  for (let i = 0; i < 6; i++) {
    spawnHeartParticle();
  }
}, 500);
