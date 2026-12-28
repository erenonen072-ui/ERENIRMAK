
// =====================================
// IRMAK & EREN ❤️
// SONSUZA KADAR SEN
// =====================================


// 1. SİNEMATİK AÇILIŞ

const enterButton = document.getElementById("enterSite");
const cinematic = document.getElementById("cinematic");

enterButton.addEventListener("click", () => {
  cinematic.classList.add("hide");

  createHeartExplosion();

  setTimeout(() => {
    cinematic.style.display = "none";
  }, 1300);
});


// 2. KAR YAĞIŞI

const snowContainer = document.getElementById("snow");

function createSnow() {
  const snow = document.createElement("div");

  snow.className = "flake";
  snow.textContent = Math.random() > 0.5 ? "❄" : "•";

  snow.style.left = Math.random() * 100 + "vw";
  snow.style.fontSize = (Math.random() * 12 + 7) + "px";
  snow.style.opacity = Math.random() * 0.7 + 0.3;
  snow.style.animationDuration = (Math.random() * 8 + 7) + "s";
  snow.style.setProperty(
    "--drift",
    (Math.random() * 160 - 80) + "px"
  );

  snowContainer.appendChild(snow);

  setTimeout(() => {
    snow.remove();
  }, 16000);
}

setInterval(createSnow, 180);


// 3. KALP PATLAMASI

function createHeartExplosion() {
  const symbols = ["❤️", "💗", "✨", "💖", "⭐"];

  for (let i = 0; i < 35; i++) {
    const heart = document.createElement("span");

    heart.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.position = "fixed";
    heart.style.zIndex = "150";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = Math.random() * 100 + "vh";
    heart.style.fontSize = Math.random() * 25 + 12 + "px";
    heart.style.pointerEvents = "none";
    heart.style.transition = "all 2s ease";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.style.transform =
        "translateY(-180px) rotate(360deg) scale(0.2)";
      heart.style.opacity = "0";
    }, 50);

    setTimeout(() => heart.remove(), 2200);
  }
}


// 4. KAR KÜRESİ

const snowGlobe = document.getElementById("snowGlobe");
const globeSnow = document.getElementById("globeSnow");

function createGlobeSnow() {
  const flake = document.createElement("span");

  flake.className = "globe-flake";
  flake.textContent = "❄";

  flake.style.left = Math.random() * 95 + "%";
  flake.style.fontSize = Math.random() * 10 + 7 + "px";
  flake.style.animationDuration = (Math.random() * 3 + 3) + "s";
  flake.style.animationDelay = Math.random() * 2 + "s";

  globeSnow.appendChild(flake);

  setTimeout(() => flake.remove(), 7000);
}

setInterval(createGlobeSnow, 250);

snowGlobe.addEventListener("click", () => {
  snowGlobe.classList.remove("shake");

  // Animasyonu yeniden başlat
  void snowGlobe.offsetWidth;

  snowGlobe.classList.add("shake");

  // Kürenin içine yoğun kar yağdır
  for (let i = 0; i < 35; i++) {
    setTimeout(createGlobeSnow, i * 30);
  }
});


// 5. KENDİ MÜZİĞİNİ SEÇ

const musicJump = document.getElementById("musicJump");
const musicFile = document.getElementById("musicFile");
const chosenAudio = document.getElementById("chosenAudio");
const musicStatus = document.getElementById("musicStatus");
const clearMusic = document.getElementById("clearMusic");

let selectedAudioUrl = null;

musicJump.addEventListener("click", () => {
  document.getElementById("music").scrollIntoView({
    behavior: "smooth"
  });

  setTimeout(() => musicFile.click(), 500);
});

musicFile.addEventListener("change", () => {
  const file = musicFile.files[0];

  if (!file) return;

  if (selectedAudioUrl) {
    URL.revokeObjectURL(selectedAudioUrl);
  }

  selectedAudioUrl = URL.createObjectURL(file);

  chosenAudio.src = selectedAudioUrl;
  chosenAudio.hidden = false;

  musicStatus.textContent =
    "Şarkın hazır: " + file.name +
    " — Dinlemek için oynat düğmesine bas.";

  // Otomatik çalma yok.
  chosenAudio.pause();
});

clearMusic.addEventListener("click", () => {
  chosenAudio.pause();
  chosenAudio.removeAttribute("src");
  chosenAudio.load();
  chosenAudio.hidden = true;

  if (selectedAudioUrl) {
    URL.revokeObjectURL(selectedAudioUrl);
  }

  selectedAudioUrl = null;
  musicFile.value = "";

  musicStatus.textContent = "Şarkı kaldırıldı. Yeni bir müzik seçebilirsin.";
});


// 6. AŞK TESTİ

const quizQuestions = [
  {
    question: "Sence benim en sevdiğim şey ne?",
    answers: [
      "Seninle konuşmak",
      "Birlikte gülmek",
      "Hepsi ❤️"
    ],
    result: "Hepsi! Seninle olan her şey güzel. ❤️"
  },
  {
    question: "Bir dilek hakkım olsa ne dilerdim?",
    answers: [
      "Dünyayı gezmek",
      "Yeni bir araba",
      "Senin mutlu olmanı"
    ],
    result: "En büyük dileğim senin hep mutlu olman. 💗"
  },
  {
    question: "Bu hikâyenin adı ne olsun?",
    answers: [
      "Güzel bir tesadüf",
      "En güzel hikâyem",
      "Sonsuza kadar"
    ],
    result: "Sonsuza kadar... Çünkü en güzel hikâyem sensin. ❤️"
  },
  {
    question: "Yeni yılda en çok ne istiyorum?",
    answers: [
      "Daha çok anı",
      "Daha çok gülüş",
      "Birlikte güzel günler"
    ],
    result: "Cevapların hepsi olabilir. Birlikte nice güzel yıllara! ✨"
  }
];

let currentQuestion = 0;

const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizResult = document.getElementById("quizResult");

function showQuestion() {
  const question = quizQuestions[currentQuestion];

  quizQuestion.textContent = question.question;
  quizOptions.innerHTML = "";
  quizResult.textContent = "";

  question.answers.forEach(answer => {
    const button = document.createElement("button");

    button.textContent = answer;

    button.addEventListener("click", () => {
      quizResult.textContent = question.result;

      setTimeout(() => {
        currentQuestion++;

        if (currentQuestion >= quizQuestions.length) {
          currentQuestion = 0;
        }

        showQuestion();
      }, 2500);
    });

    quizOptions.appendChild(button);
  });
}

showQuestion();


// 7. AŞK KAVANOZU

const loveNotes = [
  "Gülüşün benim en sevdiğim manzara. ❤️",
  "Seninle sıradan günler bile özel.",
  "İyi ki hayatımdasın Irmak.",
  "Her güzel dileğimde sen varsın.",
  "Birlikte daha çok anı biriktirelim.",
  "Kalbimin en güzel köşesi senin.",
  "Seninle geçen zaman çok değerli.",
  "Bazen tek bir mesajın bile günümü güzelleştiriyor.",
  "İyi ki biz olmuşuz.",
  "Sana söyleyecek güzel şeylerim hiç bitmeyecek."
];

const jarButtons = document.querySelectorAll(".jar-grid button");

jarButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    const noteIndex =
      Math.floor(Math.random() * loveNotes.length);

    showModal(
      "💌",
      "Sana küçük bir not",
      loveNotes[noteIndex]
    );
  });
});


// 8. MODAL PENCERESİ

const modal = document.getElementById("modal");
const modalIcon = document.getElementById("modalIcon");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalClose = document.getElementById("modalClose");

function showModal(icon, title, message) {
  modalIcon.textContent = icon;
  modalTitle.textContent = title;
  modalText.textContent = message;

  modal.classList.add("show");
}

modalClose.addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", event => {
  if (event.target === modal) {
    modal.classList.remove("show");
  }
});


// 9. YENİ YIL DİLEĞİ

const wishInput = document.getElementById("wishInput");
const wishButton = document.getElementById("wishButton");
const wishResult = document.getElementById("wishResult");

wishButton.addEventListener("click", () => {
  const wish = wishInput.value.trim();

  if (!wish) {
    wishResult.textContent = "Önce güzel bir dilek tut. ✨";
    return;
  }

  wishResult.textContent =
    "Dileğin yıldızlara gönderildi. ✨❤️";

  createHeartExplosion();

  wishInput.value = "";
});


// 10. YENİ YIL GERİ SAYIMI

function updateCountdown() {
  const now = new Date();

  let target = new Date(
    now.getFullYear() + 1,
    0,
    1,
    0,
    0,
    0
  );

  const difference = target - now;

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  const hours = Math.floor(
    (difference / (1000 * 60 * 60)) % 24
  );

  const minutes = Math.floor(
    (difference / (1000 * 60)) % 60
  );

  const seconds = Math.floor(
    (difference / 1000) % 60
  );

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


// 11. SAYFAYA DOKUNUNCA KALPLER

document.addEventListener("click", event => {
  if (
    event.target.closest("button") ||
    event.target.closest("a") ||
    event.target.closest("input") ||
    event.target.closest("textarea")
  ) {
    return;
  }

  const heart = document.createElement("span");

  heart.textContent = "♥";
  heart.style.position = "fixed";
  heart.style.left = event.clientX + "px";
  heart.style.top = event.clientY + "px";
  heart.style.color = "#ff9eaf";
  heart.style.fontSize = "25px";
  heart.style.zIndex = "90";
  heart.style.pointerEvents = "none";
  heart.style.textShadow = "0 0 15px #ff6688";
  heart.style.transition = "all 1.5s ease";

  document.body.appendChild(heart);

  requestAnimationFrame(() => {
    heart.style.transform = "translateY(-90px) scale(1.8)";
    heart.style.opacity = "0";
  });

  setTimeout(() => heart.remove(), 1600);
});


// 12. SAYFA AÇILINCA KONSOL MESAJI

console.log(
  "%cIRMAK ❤️ EREN",
  "font-size:30px;color:#e8c77e;font-weight:bold;"
);

console.log(
  "%cSonsuza kadar sen...",
  "font-size:18px;color:#ffb6c3;"
);
