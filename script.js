/* Yasir Arafat Noman */
const pages = ["password", "intro", "birthday", "balloons", "cake", "gallery", "letter", "final"];
let currentPage = "password";
const audio = document.getElementById("birthdayMusic");
const musicControl = document.getElementById("musicControl");
const musicLabel = document.getElementById("musicLabel");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function goToPage(name) {
  if (!pages.includes(name) || name === currentPage) return;
  const oldPage = document.getElementById(`page-${currentPage}`);
  const newPage = document.getElementById(`page-${name}`);
  oldPage.classList.add("leaving");
  window.setTimeout(() => {
    oldPage.classList.remove("active", "leaving");
    newPage.classList.add("active");
    currentPage = name;
    if (name === "birthday") startPetals();
    if (name === "final") launchConfetti(90);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 280);
}

document.getElementById("passwordForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const value = document.getElementById("passwordInput").value.trim();
  const error = document.getElementById("passwordError");
  if (value !== "16") {
    error.textContent = "Not quite! Try the little hint above. ♡";
    document.getElementById("passwordInput").classList.add("shake");
    window.setTimeout(() => document.getElementById("passwordInput").classList.remove("shake"), 350);
    return;
  }
  error.textContent = "";
  try {
    await audio.play();
    setMusicState(true);
  } catch {
    setMusicState(false);
  }
  goToPage("intro");
});

document.querySelectorAll(".next-button").forEach((button) => {
  button.addEventListener("click", () => goToPage(button.dataset.next));
});

function setMusicState(isPlaying) {
  musicControl.classList.toggle("playing", isPlaying);
  musicLabel.textContent = isPlaying ? "Music on" : "Music off";
}

musicControl.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      setMusicState(true);
    } catch {
      showToast("Please add music.mp3 to the website folder.");
      setMusicState(false);
    }
  } else {
    audio.pause();
    setMusicState(false);
  }
});

const compliments = {
  personality: "Your personality has a warmth that makes ordinary moments feel special. Never lose that beautiful spark.",
  smile: "Your smile has its own magic. It can make a simple moment feel like the best part of the day.",
  eyes: "Your eyes hold a kind of beauty that words can never quite explain. They make you unforgettable.",
  kindness: "Your kindness says so much about your heart. The way you care is one of the loveliest things about you."
};
document.querySelectorAll(".balloon").forEach((balloon) => {
  balloon.addEventListener("click", () => {
    if (balloon.classList.contains("popped")) return;
    balloon.classList.add("popped");
    const key = balloon.dataset.balloon;
    document.getElementById("complimentText").textContent = compliments[key];
    document.getElementById("complimentCard").animate(
      [{ opacity: .3, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }],
      { duration: 450, easing: "ease-out" }
    );
    if (document.querySelectorAll(".balloon.popped").length === 4) {
      showToast("All four little reminders, just for you. ♡");
    }
  });
});

let candlesOut = 0;
document.querySelectorAll(".candle").forEach((candle) => {
  candle.addEventListener("click", () => {
    if (candle.classList.contains("out")) return;
    candle.classList.add("out");
    candlesOut += 1;
    document.getElementById("candleStatus").textContent = `${3 - candlesOut} candle${3 - candlesOut === 1 ? "" : "s"} left — make your wish!`;
    if (candlesOut === 3) {
      document.getElementById("candleStatus").textContent = "Wish made! Let the flowers fall. ♡";
      document.getElementById("cakeReveal").classList.add("show");
      document.getElementById("cakeNext").disabled = false;
      launchConfetti(65, true);
      startPetals();
    }
  });
});

function startPetals() {
  const field = document.querySelector(".petal-field");
  if (!field || field.dataset.started === "yes") return;
  field.dataset.started = "yes";
  const symbols = ["✿", "❀", "✧", "♡"];
  for (let i = 0; i < 22; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${5 + Math.random() * 7}s`;
    petal.style.animationDelay = `${Math.random() * 5}s`;
    petal.style.setProperty("--drift", `${Math.random() * 160 - 80}px`);
    field.appendChild(petal);
  }
}

document.querySelectorAll(".photo-card").forEach((card) => {
  card.addEventListener("click", () => {
    const image = document.getElementById("lightboxImage");
    image.src = card.dataset.photo;
    document.getElementById("photoLightbox").classList.add("open");
  });
});
function closeLightbox() {
  document.getElementById("photoLightbox").classList.remove("open");
  document.getElementById("lightboxImage").src = "";
}
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("photoLightbox").addEventListener("click", (event) => {
  if (event.target.id === "photoLightbox") closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

document.getElementById("envelopeButton").addEventListener("click", () => {
  const envelope = document.getElementById("envelopeButton");
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  document.getElementById("envelopeHint").textContent = "A little note, from Ruhul to you ♡";
  window.setTimeout(() => document.getElementById("letterContent").classList.add("show"), 650);
  window.setTimeout(() => document.querySelector(".letter-next").scrollIntoView({ behavior: "smooth", block: "nearest" }), 900);
});

document.getElementById("celebrateButton").addEventListener("click", () => {
  launchConfetti(150);
  showToast("A birthday full of love and happiness, Nabila! ♡");
});

function launchConfetti(amount, petalsOnly = false) {
  const layer = document.getElementById("confettiLayer");
  const symbols = petalsOnly ? ["✿", "❀", "♡"] : ["✦", "♡", "✿", "•"];
  for (let i = 0; i < amount; i += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.color = ["#d77f99", "#e8b6a0", "#c69a70", "#f0c7d2", "#ffffff"][Math.floor(Math.random() * 5)];
    piece.style.fontSize = `${10 + Math.random() * 12}px`;
    piece.style.setProperty("--x", `${Math.random() * 220 - 110}px`);
    piece.style.setProperty("--duration", `${3 + Math.random() * 4}s`);
    layer.appendChild(piece);
    window.setTimeout(() => piece.remove(), 7500);
  }
}
