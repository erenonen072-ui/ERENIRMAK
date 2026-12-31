
/* ======================================
   IRMAK & EREN — WEBSITE INTERACTIONS ❤️
====================================== */

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);

/* AÇILIŞ */
const intro = $("#intro");
const mainSite = $("#mainSite");
const enterButton = $("#enterButton");

enterButton?.addEventListener("click", () => {
  intro?.classList.add("hide");

  setTimeout(() => {
    intro?.classList.add("hidden");
    mainSite?.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 900);

  createHeartBurst(innerWidth / 2, innerHeight / 2, 20);
});

/* GENEL KAR YAĞIŞI */
const snow = $("#snow");

function createSnow() {
  if (!snow) return;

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

menuButton?.addEventListener("click", () => {
  navigation?.classList.toggle("open");

  if (navigation) {
    menuButton.textContent =
      navigation.classList.contains("open") ? "×" : "☰";
  }
});

navigation?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    if (menuButton) menuButton.textContent = "☰";
  });
});

/* MESAJ PENCERESİ */
const modal = $("#messageModal");
const modalMessage = $("#modalMessage");

function openModal(message) {
  if (!modal || !modalMessage) return;

  modalMessage.textContent = message || "Seni çok seviyorum. ❤️";
  modal.classList.remove("hidden");
}

function closeModal() {
  modal?.classList.add("hidden");
}

$("#closeModal")?.addEventListener("click", closeModal);

modal?.addEventListener("click", event => {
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

treeMagic?.addEventListener("click", () => {
  treeScene?.classList.toggle("magic-on");

  const active = treeScene?.classList.contains("magic-on");

  treeMagic.textContent = active
    ? "Işıkları söndür ✨"
    : "Ağacın ışıklarını yak ✨";

  createHeartBurst(innerWidth / 2, innerHeight / 2, 25);
});

/* AĞACIN SÜSLERİ */
$$(".tree-ornaments button").forEach(ornament => {
  ornament.addEventListener("click", event => {
    event.stopPropagation();

    openModal(ornament.dataset.treeMessage);
    createHeartBurst(innerWidth / 2, innerHeight / 2, 10);
  });
});

/* AĞACIN YILDIZI */
$("#treeStar")?.addEventListener("click", () => {
  openModal(
    "Yıldızımın altında tek bir dileğim var: Seninle nice güzel yıllara. ❤️"
  );

  createHeartBurst(innerWidth / 2, innerHeight / 2, 25);
});

/* AĞACIN ALTINDAKİ HEDİYELER */
$$(".tree-gift").forEach(gift => {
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
  if (!globeSnow) return;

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

globe?.addEventListener("click", () => {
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

  if (globeMessage) {
    globeMessage.textContent =
      messages[(globeClicks - 1) % messages.length];
  }

  if (globeSnow) {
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
  }

  setTimeout(() => globe.classList.remove("shake"), 700);
});

/* SÜRPRİZ KUTULARI */
$$(".surprise-card").forEach(card => {
  card.addEventListener("click", () => {
    openModal(card.dataset.message);
    createHeartBurst(innerWidth / 2, innerHeight / 2, 18);
  });
});

/* GİZLİ ŞİFRELİ KUTU */
const secretPassword = $("#secretPassword");
const unlockSecret = $("#unlockSecret");
const secretFeedback = $("#secretFeedback");
const secretMessage = $("#secretMessage");

const SECRET_PASSWORD = "15122025";

function checkSecretPassword() {
  if (!secretPassword) return;

  if (secretPassword.value.trim() === SECRET_PASSWORD) {
    if (secretFeedback) {
      secretFeedback.textContent = "Doğru şifre! ❤️";
    }

    secretMessage?.classList.remove("hidden");

    createHeartBurst(innerWidth / 2, innerHeight / 2, 30);
  } else {
    if (secretFeedback) {
      secretFeedback.textContent =
        "Bu kez olmadı aşkım, tekrar dene. 💗";
    }

    secretPassword.value = "";
  }
}

unlockSecret?.addEventListener("click", checkSecretPassword);

secretPassword?.addEventListener("keydown", event => {
  if (event.key === "Enter") checkSecretPassword();
});

/* YILDIZ HARİTASI — KALP OLUŞTURMA */
const starMap = $("#starMap");
const mapStars = [...$$(".map-star")];

const heartPositions = [
  [50, 22],
  [35, 12],
  [20, 22],
  [25, 42],
  [50, 75],
  [75, 42]
];

let selectedStars = [];

mapStars.forEach((star, index) => {
  star.addEventListener("click", () => {
    if (selectedStars.includes(index)) return;

    selectedStars.push(index);
    star.classList.add("star-selected");

    const position = heartPositions[index] || [50, 50];

    const heart = document.createElement("span");
    heart.className = "star-heart-particle";
    heart.textContent = "♥";
    heart.style.left = position[0] + "%";
    heart.style.top = position[1] + "%";

    starMap?.appendChild(heart);

    openModal(star.dataset.message);
    createHeartBurst(innerWidth / 2, innerHeight / 2, 12);

    if (selectedStars.length === mapStars.length) {
      setTimeout(() => {
        openModal(
          "Yıldızlarımız birleşti ve gökyüzünde bir kalp oluştu. ❤️"
        );

        createHeartBurst(innerWidth / 2, innerHeight / 2, 45);
      }, 500);
    }
  });
});

/* KAZI KAZAN GİZLİ MESAJ */
const scratchCanvas = $("#scratchCanvas");

if (scratchCanvas) {
  const ctx = scratchCanvas.getContext("2d");
  let scratching = false;
  let scratchStarted = false;

  function setupScratchCanvas() {
    const rect = scratchCanvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio || 1;

    scratchCanvas.width = rect.width * ratio;
    scratchCanvas.height = rect.height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const gradient = ctx.createLinearGradient(
      0, 0, rect.width, rect.height
    );

    gradient.addColorStop(0, "#f8e6b4");
    gradient.addColorStop(.5, "#c9953e");
    gradient.addColorStop(1, "#ffe7a4");

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = "#69451b";
    ctx.font = "600 20px Poppins";
    ctx.textAlign = "center";
    ctx.fillText("BURAYI KAZI ✨", rect.width / 2, rect.height / 2);

    ctx.font = "28px sans-serif";
    ctx.fillText("♥", rect.width / 2, rect.height / 2 + 45);
  }

  setupScratchCanvas();

  function getScratchPosition(event) {
    const rect = scratchCanvas.getBoundingClientRect();

    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  function scratch(event) {
    if (!scratching) return;

    const position = getScratchPosition(event);

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(position.x, position.y, 23, 0, Math.PI * 2);
    ctx.fill();

    scratchStarted = true;
  }

  scratchCanvas.addEventListener("pointerdown", event => {
    scratching = true;
    scratchCanvas.setPointerCapture(event.pointerId);
    scratch(event);
  });

  scratchCanvas.addEventListener("pointermove", scratch);

  scratchCanvas.addEventListener("pointerup", () => {
    scratching = false;
  });

  scratchCanvas.addEventListener("pointercancel", () => {
    scratching = false;
  });

  scratchCanvas.addEventListener("pointerleave", () => {
    scratching = false;
  });

  window.addEventListener("resize", () => {
    if (!scratchStarted) setupScratchCanvas();
  });
}

/* GELECEK MEKTUBU — 31 ARALIK 2027 */
const futureLetterContent = $("#futureLetterContent");
const futureLetterLock = $("#futureLetterLock");

function updateFutureLetter() {
  const unlockDate = new Date(2027, 11, 31, 0, 0, 0);
  const now = new Date();

  if (now >= unlockDate) {
    futureLetterContent?.classList.remove("hidden");

    if (futureLetterLock) {
      futureLetterLock.textContent =
        "Mektubun artık açıldı. Geçmişten geleceğe sevgilerle. ❤️";
    }
  } else {
    futureLetterContent?.classList.add("hidden");

    if (futureLetterLock) {
      futureLetterLock.textContent =
        "Bu mektup 31 Aralık 2027 tarihinde açılacak. ❤️";
    }
  }
}

updateFutureLetter();
setInterval(updateFutureLetter, 60000);

/* PERDELERİ AÇ */
const openCurtains = $("#openCurtains");
const curtainStage = $("#curtainStage");

openCurtains?.addEventListener("click", () => {
  curtainStage?.classList.add("curtains-open");

  openCurtains.textContent = "Sürprizimiz açıldı ❤️";
  openCurtains.disabled = true;

  createHeartBurst(innerWidth / 2, innerHeight / 2, 40);
});

/* KALBE DOKUN */
const touchHeartButton = $("#touchHeartButton");
const touchHeartMessage = $("#touchHeartMessage");

const heartMessages = [
  "Kalbimin en güzel yeri senin. ❤️",
  "Her gün yeniden seni seçiyorum.",
  "İyi ki hayatımdasın Irmak.",
  "Sen benim en güzel tesadüfümsün.",
  "Bir ömür elini bırakmak istemiyorum. 💍"
];

let heartMessageIndex = 0;

touchHeartButton?.addEventListener("click", () => {
  if (touchHeartMessage) {
    touchHeartMessage.textContent =
      heartMessages[heartMessageIndex % heartMessages.length];

    heartMessageIndex++;
  }

  createHeartBurst(innerWidth / 2, innerHeight / 2, 25);
});

/* AŞK FİLMİ / METİN FRAGMANI */
const playTrailer = $("#playTrailer");
const trailerMessage = $("#trailerMessage");

const trailerScenes = [
  "Her şey bir gün başladı... ❤️",
  "Sonra hayatıma sen girdin.",
  "Birlikte güldük, birlikte hayaller kurduk.",
  "Ve anladım ki en güzel hikâyem sensin.",
  "Bu hikâyenin sonu yok... Sonsuza kadar sen. ❤️"
];

let trailerTimer;

playTrailer?.addEventListener("click", () => {
  if (!trailerMessage) return;

  clearTimeout(trailerTimer);

  let scene = 0;
  playTrailer.disabled = true;

  function showScene() {
    trailerMessage.textContent = trailerScenes[scene];
    trailerMessage.classList.remove("visible");

    void trailerMessage.offsetWidth;
    trailerMessage.classList.add("visible");

    scene++;

    if (scene < trailerScenes.length) {
      trailerTimer = setTimeout(showScene, 2500);
    } else {
      playTrailer.disabled = false;
      createHeartBurst(innerWidth / 2, innerHeight / 2, 35);
    }
  }

  showScene();
});

/* SONSUZLUK */
const infinityButton = $("#infinityButton");
const infinityMessage = $("#infinityMessage");

infinityButton?.addEventListener("click", () => {
  if (infinityMessage) {
    infinityMessage.textContent =
      "Bir başlangıcımız var ama sevgimizin sonu yok. ∞❤️";
  }

  createHeartBurst(innerWidth / 2, innerHeight / 2, 30);
});

/* SON KALP */
const heartButton = $("#heartButton");

heartButton?.addEventListener("click", () => {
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

  if ($("#days")) $("#days").textContent = String(days).padStart(2, "0");
  if ($("#hours")) $("#hours").textContent = String(hours).padStart(2, "0");
  if ($("#minutes")) $("#minutes").textContent = String(minutes).padStart(2, "0");
  if ($("#seconds")) $("#seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* BİRLİKTE GEÇEN ZAMAN ❤️ */
const relationshipStart = new Date(2025, 11, 15, 0, 0, 0);

function updateLoveCounter() {
  const now = new Date();
  const difference = Math.max(
    0,
    now.getTime() - relationshipStart.getTime()
  );

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  if ($("#loveDays")) $("#loveDays").textContent = days;
  if ($("#loveHours")) $("#loveHours").textContent = String(hours).padStart(2, "0");
  if ($("#loveMinutes")) $("#loveMinutes").textContent = String(minutes).padStart(2, "0");
  if ($("#loveSeconds")) $("#loveSeconds").textContent = String(seconds).padStart(2, "0");
}

updateLoveCounter();
setInterval(updateLoveCounter, 1000);

/* MÜZİK */
const loveMusic = $("#loveMusic");

loveMusic?.addEventListener("error", () => {
  console.warn("Müzik dosyası bulunamadı. musicsarki.mp3 yolunu kontrol et.");
});

loveMusic?.addEventListener("play", () => {
  document.title = "♫ Irmak & Eren";
});

loveMusic?.addEventListener("pause", () => {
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

  $$(
    ".section, .reason-card, .surprise-card, .letter-card, .music-card"
  ).forEach(element => {
    element.classList.add("reveal");
    observer.observe(element);
  });
}

console.log("Irmak & Eren sitesi hazır ❤️");
