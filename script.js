// 1. Floating background hearts
const heartsContainer = document.getElementById("heartsContainer");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText = "♥";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 16 + 12 + "px";
  heart.style.animationDuration = Math.random() * 5 + 6 + "s";
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 11000);
}

setInterval(createHeart, 650);

// 2. Envelope open/close
const envelope = document.getElementById("envelope");
envelope.addEventListener("click", () => {
  envelope.classList.toggle("open");
});

// 3. Flip cards on tap/click
const cards = document.querySelectorAll(".flip-card");
cards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});

// 4. Coffee date buttons
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const responseMsg = document.getElementById("responseMsg");

yesBtn.addEventListener("click", () => {
  responseMsg.textContent = "Yay! Ab bas din aur time bata do, coffee meri taraf se! ☕✨";
  noBtn.style.display = "none";
});

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

function moveNoButton() {
  const x = Math.floor(Math.random() * 140) - 70;
  const y = Math.floor(Math.random() * 80) - 40;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
  responseMsg.textContent = "Arre itni jaldi mana mat karo, ek baar aur socho! 😄";
}