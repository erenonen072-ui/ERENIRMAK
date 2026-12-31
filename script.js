
"use strict";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

/* MESAJ PENCERESİ */

function showMessage(message) {
  $("#modalText").textContent = message;
  $("#modal").classList.add("show");
}

function closeModal() {
  $("#modal").classList.remove("show");
}

$("#closeModal").addEventListener("click", closeModal);

$("#modal").addEventListener("click", (event) => {
  if (event.target.id === "modal") closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

$$("[data-message]").forEach((button) => {
  button.addEventListener("click", () => {
    showMessage(button.dataset.message);
  });
});

/* AÇILIŞ */

$("#enterButton").addEventListener("click", () => {
  $("#intro").classList.add("hide");
  document.body.classList.add("entered");
  createHeart(window.innerWidth / 2, window.innerHeight / 2);
});

/* MOBİL MENÜ */

$("#menuButton").addEventListener("click", () => {
  $("#navigation").classList.toggle("open");
});

$$(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    $("#navigation").classList.remove("open");
  });
});

/* KAR YAĞIŞI */

const snowContainer = $("#snow");

function createSnow() {
  const flake = document.createElement("span");
  flake.className = "snowflake";
  flake.textContent = "❄";

  flake.style.left = Math.random() * 100 + "vw";
  flake.style.opacity = Math.random() * 0.7 + 0.2;
  flake.style.fontSize = Math.random() * 10 + 8 + "px";
  flake.style.animationDuration = Math.random() * 6 + 6 + "s";

  snowContainer.appendChild(flake);

  setTimeout(() => flake.remove(), 13000);
}

setInterval(createSnow, 250);

/* KALP PARÇACIKLARI */

function createHeart(x, y) {
  for (let i = 0; i < 7; i++) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = "♥";
    heart.style.left = x + (Math.random() * 80 - 40) + "px";
    heart.style.top = y + (Math.random() * 50 - 25) + "px";
    heart.style.fontSize = Math.random() * 20 + 12 + "px";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2100);
  }
}

document.addEventListener("click", (event) => {
  if (event.target.closest("button.gold-btn")) {
    createHeart(event.clientX, event.clientY);
  }
});

/* AĞAÇ */

$("#treeWishButton").addEventListener("click", () => {
  showMessage("Yeni yıldan tek dileğim var: Seninle daha nice güzel yıllar geçirmek. Seni seviyorum Irmak. ❤️");
});

/* KAR KÜRESİ */

const globe = $("#shakeGlobe");
const globeSnow = $("#globeSnow");

function createGlobeSnow() {
  const flake = document.createElement("span");
  flake.className = "globe-flake";
  flake.textContent = "❄";
  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = Math.random() * 12 + 8 + "px";
  flake.style.animationDuration = Math.random() * 3 + 3 + "s";

  globeSnow.appendChild(flake);
  setTimeout(() => flake.remove(), 7000);
}

setInterval(createGlobeSnow, 250);

$("#shakeGlobeButton").addEventListener("click", () => {
  globe.classList.remove("shaking");
  void globe.offsetWidth;
  globe.classList.add("shaking");

  $("#globeMessage").textContent = "Seninle her kış, bir masal gibi. ❤️";

  setTimeout(() => globe.classList.remove("shaking"), 700);
});

/* GELECEK MEKTUBU */

function checkFutureLetter() {
  const unlockDate = new Date("2027-12-31T00:00:00");
  const now = new Date();

  if (now >= unlockDate) {
    $("#futureLock").classList.add("hidden");
    $("#futureContent").classList.remove("hidden");
  }
}

checkFutureLetter();

/* GİZLİ ŞİFRE */

$("#unlockSecret").addEventListener("click", () => {
  const password = $("#secretPassword").value.trim();

  if (password === "15122025") {
    $("#secretFeedback").textContent = "Doğru şifre! ❤️";
    $("#secretMessage").classList.remove("hidden");
    createHeart(window.innerWidth / 2, window.innerHeight / 2);
  } else {
    $("#secretFeedback").textContent = "Bu tarih değil. Tekrar dene. ❤️";
    $("#secretMessage").classList.add("hidden");
  }
});

$("#secretPassword").addEventListener("keydown", (event) => {
  if (event.key === "Enter") $("#unlockSecret").click();
});

/* YILDIZLAR */

$$(".map-star").forEach((star) => {
  star.addEventListener("click", () => {
    $$(".map-star").forEach((item) => item.classList.remove("selected"));
    star.classList.add("selected");
    $("#starMessage").textContent = star.dataset.message;
  });
});

/* KAZI KARTI */

const scratchCanvas = $("#scratchCanvas");
const scratchCtx = scratchCanvas.getContext("2d");
let scratching = false;
let scratched = false;

function setupScratch() {
  const rect = scratchCanvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;

  scratchCanvas.width = rect.width * ratio;
  scratchCanvas.height = rect.height * ratio;

  scratchCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
  scratchCtx.globalCompositeOperation = "source-over";

  const gradient = scratchCtx.createLinearGradient(0, 0, rect.width, rect.height);
  gradient.addColorStop(0, "#f5e5c5");
  gradient.addColorStop(0.5, "#b9a17b");
  gradient.addColorStop(1, "#6f5a43");

  scratchCtx.fillStyle = gradient;
  scratchCtx.fillRect(0, 0, rect.width, rect.height);

  scratchCtx.fillStyle = "#fff7ec";
  scratchCtx.font = "bold 20px Poppins";
  scratchCtx.textAlign = "center";
  scratchCtx.fillText("BURAYI KAZI ✨", rect.width / 2, rect.height / 2);

  scratchCtx.globalCompositeOperation = "destination-out";
}

function scratchAt(event) {
  if (!scratching || scratched) return;

  const rect = scratchCanvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  scratchCtx.beginPath();
  scratchCtx.arc(x, y, 24, 0, Math.PI * 2);
  scratchCtx.fill();

  const pixels = scratchCtx.getImageData(
    0, 0, scratchCanvas.width, scratchCanvas.height
  ).data;

  let transparent = 0;

  for (let i = 3; i < pixels.length; i += 4) {
    if (pixels[i] === 0) transparent++;
  }

  if (transparent / (pixels.length / 4) > 0.45) {
    scratched = true;
    scratchCanvas.style.opacity = "0";
    scratchCanvas.style.pointerEvents = "none";
  }
}

scratchCanvas.addEventListener("pointerdown", (event) => {
  scratching = true;
  scratchCanvas.setPointerCapture(event.pointerId);
  scratchAt(event);
});

scratchCanvas.addEventListener("pointermove", scratchAt);

scratchCanvas.addEventListener("pointerup", () => {
  scratching = false;
});

scratchCanvas.addEventListener("pointercancel", () => {
  scratching = false;
});

window.addEventListener("load", setupScratch);

/* KALP */

$("#touchHeartButton").addEventListener("click", () => {
  $("#heartMessage").textContent = "Kalbim her attığında seni seçiyor Irmak. ❤️";
  createHeart(window.innerWidth / 2, window.innerHeight / 2);
});

/* ZAMANI DURDUR */

let timeStopTimer;

$("#timeStopButton").addEventListener("click", () => {
  document.body.classList.add("time-stopped");

  showMessage("Bir anlığına zamanı durdursam, seninle geçen bu güzel anı saklardım. ❤️");

  clearTimeout(timeStopTimer);

  timeStopTimer = setTimeout(() => {
    document.body.classList.remove("time-stopped");
  }, 4000);
});

$("#closeModal").addEventListener("click", () => {
  document.body.classList.remove("time-stopped");
});

/* MÜZİK */

const music = $("#loveMusic");
const musicButton = $("#musicButton");

musicButton.addEventListener("click", async () => {
  try {
    if (music.paused) {
      await music.play();
      musicButton.textContent = "Ⅱ Şarkıyı Durdur";
      $("#musicStatus").textContent = "Şarkımız çalıyor. ❤️";
    } else {
      music.pause();
      musicButton.textContent = "▶ Şarkımızı Başlat";
      $("#musicStatus").textContent = "Müzik duraklatıldı.";
    }
  } catch (error) {
    $("#musicStatus").textContent = "Müzik dosyası bulunamadı. musicsarki.mp3 dosyasını kontrol et.";
  }
});

music.addEventListener("ended", () => {
  musicButton.textContent = "▶ Şarkımızı Başlat";
});

/* SAYAÇ */

const relationshipStart = new Date("2025-12-15T00:00:00");

function updateCounters() {
  const now = new Date();
  let difference = Math.max(0, now - relationshipStart);

  const totalSeconds = Math.floor(difference / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  $("#loveDays").textContent = days;
  $("#loveHours").textContent = hours;
  $("#loveMinutes").textContent = minutes;
  $("#loveSeconds").textContent = seconds;

  const nextYear = new Date(now.getFullYear() + 1, 0, 1);
  const remaining = Math.max(0, Math.floor((nextYear - now) / 1000));

  $("#days").textContent = Math.floor(remaining / 86400);
  $("#hours").textContent = Math.floor((remaining % 86400) / 3600);
  $("#minutes").textContent = Math.floor((remaining % 3600) / 60);
  $("#seconds").textContent = remaining % 60;
}

updateCounters();
setInterval(updateCounters, 1000);

/* FİNAL */

$("#heartButton").addEventListener("click", () => {
  showMessage("Irmak, hayatımın en güzel hikâyesisin. İyi ki varsın. Sonsuza kadar sen. ❤️");
  createHeart(window.innerWidth / 2, window.innerHeight / 2);
});

/* BÖLÜMLERİN GÖRÜNME ANİMASYONU */

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

$$("section").forEach((section) => {
  section.classList.add("reveal");
  observer.observe(section);
});

/* GÖRSEL HATA KONTROLÜ */

$$("img").forEach((img) => {
  img.addEventListener("error", () => {
    img.style.background = "linear-gradient(135deg, #39101c, #100509)";
    img.alt = "Görsel yüklenemedi";
  });
});
