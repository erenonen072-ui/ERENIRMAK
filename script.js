
/* ==========================================
   IRMAK & EREN — CHRISTMAS LOVE WEBSITE
========================================== */

/* ELEMENTS */

const intro = document.getElementById("intro");
const mainSite = document.getElementById("mainSite");
const enterButton = document.getElementById("enterButton");
const snow = document.getElementById("snow");

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

const globe = document.getElementById("shakeGlobe");
const globeSnow = document.getElementById("globeSnow");
const globeMessage = document.getElementById("globeMessage");

const surpriseCards = document.querySelectorAll(".surprise-card");
const surpriseResult = document.getElementById("surpriseResult");

const modal = document.getElementById("messageModal");
const modalMessage = document.getElementById("modalMessage");
const closeModal = document.getElementById("closeModal");

const heartButton = document.getElementById("heartButton");
const heartRain = document.getElementById("heartRain");

/* OPENING */

enterButton.addEventListener("click", () => {
  intro.classList.add("hide");

  setTimeout(() => {
    intro.classList.add("hidden");
    mainSite.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 900);

  createHeartBurst(
    window.innerWidth / 2,
    window.innerHeight / 2,
    20
  );
});

/* SNOW ANIMATION */

function createSnow() {
  if (!snow) return;

  const amount = window.innerWidth < 600 ? 35 : 65;

  for (let i = 0; i < amount; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = Math.random() > 0.5 ? "❄" : "•";

    flake.style.left = Math.random() * 100 + "%";
    flake.style.animationDuration = (7 + Math.random() * 12) + "s";
    flake.style.animationDelay = (-Math.random() * 15) + "s";
    flake.style.fontSize = (5 + Math.random() * 12) + "px";
    flake.style.opacity = (0.25 + Math.random() * 0.7).toString();

    snow.appendChild(flake);
  }
}

createSnow();

/* MOBILE MENU */

menuButton.addEventListener("click", () => {
  navigation.classList.toggle("open");

  menuButton.textContent =
    navigation.classList.contains("open") ? "×" : "☰";
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.textContent = "☰";
  });
});

/* SNOW GLOBE */

function createGlobeSnow() {
  if (!globeSnow) return;

  const amount = 55;

  for (let i = 0; i < amount; i++) {
    const flake = document.createElement("span");

    flake.className = "globe-flake";
    flake.textContent = Math.random() > 0.6 ? "✦" : "•";

    flake.style.left = Math.random() * 100 + "%";
    flake.style.animationDuration = (3 + Math.random() * 6) + "s";
    flake.style.animationDelay = (-Math.random() * 8) + "s";
    flake.style.fontSize = (4 + Math.random() * 8) + "px";
    flake.style.opacity = (0.3 + Math.random() * 0.7).toString();

    globeSnow.appendChild(flake);
  }
}

createGlobeSnow();

let globeClickCount = 0;

globe.addEventListener("click", () => {
  globe.classList.remove("shake");

  void globe.offsetWidth;

  globe.classList.add("shake");

  globeClickCount++;

  globeMessage.textContent =
    globeClickCount % 3 === 0
      ? "Bu küredeki en güzel şey sensin. ❤️"
      : globeClickCount % 3 === 1
        ? "Birlikte nice kış masallarına... ❄"
        : "Seninle her mevsim güzel. ♥";

  // Yeni kar parçacıkları
  for (let i = 0; i < 15; i++) {
    const flake = document.createElement("span");

    flake.className = "globe-flake";
    flake.textContent = "❄";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.animationDuration = (2 + Math.random() * 3) + "s";
    flake.style.fontSize = (8 + Math.random() * 10) + "px";

    globeSnow.appendChild(flake);

    setTimeout(() => flake.remove(), 5000);
  }

  setTimeout(() => globe.classList.remove("shake"), 700);
});

/* SURPRISE CARDS */

surpriseCards.forEach(card => {
  card.addEventListener("click", () => {
    const message = card.dataset.message;

    surpriseResult.textContent = message;

    createHeartBurst(
      window.innerWidth / 2,
      window.innerHeight / 2,
      12
    );
  });
});

/* MODAL */

function openModal(message) {
  modalMessage.textContent = message;
  modal.classList.remove("hidden");
}

function closeMessageModal() {
  modal.classList.add("hidden");
}

closeModal.addEventListener("click", closeMessageModal);

modal.addEventListener("click", event => {
  if (event.target === modal) {
    closeMessageModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMessageModal();
  }
});

/* HEART PARTICLES */

function createHeartBurst(x, y, amount = 10) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");

    heart.className = "heart-particle";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = (x + (Math.random() - 0.5) * 160) + "px";
    heart.style.top = (y + (Math.random() - 0.5) * 80) + "px";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (1.3 + Math.random() * 1.2) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2600);
  }
}

/* FINAL HEART BUTTON */

heartButton.addEventListener("click", () => {
  const x = window.innerWidth / 2;
  const y = window.innerHeight * 0.7;

  createHeartBurst(x, y, 45);

  heartButton.textContent = "Benim en güzel dileğim sensin ♥";

  setTimeout(() => {
    heartButton.textContent = "Sana kocaman bir kalp ♥";
  }, 3500);
});

/* COUNTDOWN */

function updateCountdown() {
  const now = new Date();

  let targetYear = now.getFullYear();

  // Yeni yılın başlangıcına geri say
  let target = new Date(targetYear + 1, 0, 1, 0, 0, 0);

  const difference = target.getTime() - now.getTime();

  const days = Math.max(0, Math.floor(difference / 86400000));
  const hours = Math.max(0, Math.floor((difference % 86400000) / 3600000));
  const minutes = Math.max(0, Math.floor((difference % 3600000) / 60000));
  const seconds = Math.max(0, Math.floor((difference % 60000) / 1000));

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* MUSIC */

const loveMusic = document.getElementById("loveMusic");

loveMusic.addEventListener("error", () => {
  console.warn(
    "Müzik bulunamadı. music/sarki.mp3 dosyasını kontrol et."
  );
});

loveMusic.addEventListener("play", () => {
  document.title = "♫ Irmak & Eren";
});

loveMusic.addEventListener("pause", () => {
  document.title = "Irmak ❤️ Sonsuza Kadar Sen";
});

/* SCROLL REVEAL */

const revealElements = document.querySelectorAll(
  ".section, .reason-card, .surprise-card, .letter-card, .music-card"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

/* SMALL INTERACTIONS */

document.querySelectorAll(".tree-ornaments span").forEach(ornament => {
  ornament.addEventListener("click", () => {
    createHeartBurst(
      window.innerWidth / 2,
      window.innerHeight / 2,
      8
    );
  });
});

console.log("❤️ Irmak & Eren sitesi hazır!");
