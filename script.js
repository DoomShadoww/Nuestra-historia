// MUSICA
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click", () => {
  if (!playing) {
    music.play();
    musicBtn.innerHTML = "⏸️ Pausar";
    playing = true;
  } else {
    music.pause();
    musicBtn.innerHTML = "🎵 Música";
    playing = false;
  }
});


// CONTADOR
const startDate = new Date("2024-12-23");

function updateCounter() {
  const now = new Date();
  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  document.getElementById("loveCounter").innerHTML =
    `❤️ ${days} días juntos`;
}

setInterval(updateCounter, 1000);
updateCounter();


// CORAZONES
document.addEventListener("click", (e) => {
  const heart = document.createElement("div");

  heart.innerHTML = "❤️";
  heart.classList.add("heart");

  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";

  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 2000);
});


// SECRET CARD
document.querySelector(".secret-card")?.addEventListener("click", () => {
  alert("Uno de mis recuerdos favoritos contigo fue cuando...");
});


// PAGEFLIP (ESTO ES LO IMPORTANTE)
document.addEventListener("DOMContentLoaded", () => {
  const pageFlip = new St.PageFlip(document.getElementById("book"), {
    width: 400,
    height: 600,
    size: "stretch",
    showCover: true,
    mobileScrollSupport: false
  });

  pageFlip.loadFromHTML(document.querySelectorAll(".page"));
});