
/* ======================================
   IRMAK & EREN — WEBSITE INTERACTIONS
====================================== */

const $ = (selector) => document.querySelector(selector);

/* AÇILIŞ */

const intro = $("#intro");
const mainSite = $("#mainSite");

$("#enterButton").addEventListener("click", () => {
  intro.classList.add("hide");

  setTimeout(() => {
    intro.classList.add("hidden");
    mainSite.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 900);

  createHeartBurst(innerWidth / 2, innerHeight / 2, 20);
});

/* GENEL KAR YAĞIŞI */

const snow = $("#snow");

function createSnow() {
  const amount = innerWidth < 600 ? 30 : 60;

  for (let i = 0; i < amount; i++) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.textContent = Math.random() > .5 ? "❄" : "•";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.animationDuration = 7 + Math.random() * 12 + "s";
    flake.style.animationDelay = -Math.random() * 15 + "s";
    flake.style.fontSize = 5 + Math.random() * 12 + "px";
    flake.style.opacity = .25 + Math.random() * .7;
    snow.appendChild(flake);
  }
}

createSnow();

/* MOBİL MENÜ */

const menuButton = $("#menuButton");
const navigation = $("#navigation");

menuButton.addEventListener("click", () => {
  navigation.classList.toggle("open");
  menuButton.textContent = navigation.classList.contains("open") ? "×" : "☰";
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.textContent = "☰";
  });
});

/* MESAJ PENCERESİ */

const modal = $("#messageModal");
const modalMessage = $("#modalMessage");

function openModal(message) {
  modalMessage.textContent = message;
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

$("#closeModal").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

/* KALP ANİMASYONU */

function createHeartBurst(x, y, amount = 12) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = Math.random() > .5 ? "♥" : "♡";
    heart.style.left = x + (Math.random() - .5) * 160 + "px";
    heart.style.top = y + (Math.random() - .5) * 80 + "px";
    heart.style.fontSize = 15 + Math.random() * 25 + "px";
    heart.style.animationDuration = 1.3 + Math.random() + "s";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2500);
  }
}

/* AĞAÇ IŞIKLARI */

const treeScene = $("#treeScene");
const treeMagic = $("#treeMagic");

treeMagic.addEventListener("click", () => {
  treeScene.classList.toggle("magic-on");

  const active = treeScene.classList.contains("magic-on");

  treeMagic.textContent = active
    ? "Işıkları söndür ✨"
    : "Ağacın ışıklarını yak ✨";

  createHeartBurst(innerWidth / 2, innerHeight / 2, 25);
});

/* AĞACIN SÜSLERİ */

document.querySelectorAll(".tree-ornaments button").forEach(ornament => {
  ornament.addEventListener("click", event => {
    event.stopPropagation();
    openModal(ornament.dataset.treeMessage);
    createHeartBurst(innerWidth / 2, innerHeight / 2, 10);
  });
});

/* AĞACIN YILDIZI */

$("#treeStar").addEventListener("click", () => {
  openModal("Yıldızımın altında tek bir dileğim var: Seninle nice güzel yıllara. ❤️");
  createHeartBurst(innerWidth / 2, innerHeight / 2, 25);
});

/* AĞACIN ALTINDAKİ HEDİYELER */

document.querySelectorAll(".tree-gift").forEach(gift => {
  gift.addEventListener("click", () => {
    openModal(gift.dataset.message);
    createHeartBurst(innerWidth / 2, innerHeight / 2, 15);
  });
});

/* KAR KÜRESİ */

const globe = $("#shakeGlobe");
const globeSnow = $("#globeSnow");
const globeMessage = $("#globeMessage");

function createGlobeSnow(amount = 55) {
  for (let i = 0; i < amount; i++) {
    const flake = document.createElement("span");
    flake.className = "globe-flake";
    flake.textContent = Math.random() > .7 ? "✦" : "•";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.animationDuration = 3 + Math.random() * 6 + "s";
    flake.style.animationDelay = -Math.random() * 8 + "s";
    flake.style.fontSize = 4 + Math.random() * 8 + "px";
    flake.style.opacity = .3 + Math.random() * .7;
    globeSnow.appendChild(flake);
  }
}

createGlobeSnow();

let globeClicks = 0;

globe.addEventListener("click", () => {
  globe.classList.remove("shake");
  void globe.offsetWidth;
  globe.classList.add("shake");

  globeClicks++;

  const messages = [
    "Bu küçük dünya bile seninle daha güzel. ❤️",
    "Birlikte nice kış masallarına... ❄",
    "Seninle her mevsim güzel. ♥",
    "Bu kar küresindeki en güzel şey sensin.",
    "Dileğim hep yanımda olman."
  ];

  globeMessage.textContent = messages[(globeClicks - 1) % messages.length];

  // Kürenin içinde geçici kar fırtınası
  for (let i = 0; i < 35; i++) {
    const flake = document.createElement("span");
    flake.className = "globe-flake";
    flake.textContent = Math.random() > .5 ? "❄" : "✦";
    flake.style.left = Math.random() * 100 + "%";
    flake.style.animationDuration = 2 + Math.random() * 3 + "s";
    flake.style.fontSize = 8 + Math.random() * 10 + "px";

    globeSnow.appendChild(flake);
    setTimeout(() => flake.remove(), 5000);
  }

  setTimeout(() => globe.classList.remove("shake"), 700);
});

/* SÜRPRİZ KUTULARI */

document.querySelectorAll(".surprise-card").forEach(card => {
  card.addEventListener("click", () => {
    openModal(card.dataset.message);
    createHeartBurst(innerWidth / 2, innerHeight / 2, 18);
  });
});

/* SON KALP */

const heartButton = $("#heartButton");

heartButton.addEventListener("click", () => {
  createHeartBurst(innerWidth / 2, innerHeight * .7, 45);

  heartButton.textContent = "Benim en güzel dileğim sensin ♥";

  setTimeout(() => {
    heartButton.textContent = "Sana kocaman bir kalp ♥";
  }, 3500);
});

/* YENİ YIL GERİ SAYIMI */

function updateCountdown() {
  const now = new Date();
  const target = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
  const difference = Math.max(0, target.getTime() - now.getTime());

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  $("#days").textContent = String(days).padStart(2, "0");
  $("#hours").textContent = String(hours).padStart(2, "0");
  $("#minutes").textContent = String(minutes).padStart(2, "0");
  $("#seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* MÜZİK */

const loveMusic = $("#loveMusic");

loveMusic.addEventListener("error", () => {
  console.warn("Müzik dosyası bulunamadı. musicsarki.mp3 yolunu kontrol et.");
});

loveMusic.addEventListener("play", () => {
  document.title = "♫ Irmak & Eren";
});

loveMusic.addEventListener("pause", () => {
  document.title = "Irmak ❤️ Sonsuza Kadar Sen";
});

/* BÖLÜMLERİN YUMUŞAK GÖRÜNÜŞÜ */

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });

  document.querySelectorAll(
    ".section, .reason-card, .surprise-card, .letter-card, .music-card"
  ).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

console.log("Irmak & Eren sitesi hazır ❤️");
