// PERSONALIZE THESE THREE LINES.
const HER_NAME = "Trupti";
const YOUR_NAME = "from your browm bear dudu fudu";
const MUSIC_STARTS_MUTED = true;

document.title = `Happy Birthday, ${HER_NAME} ❤️`;
document.getElementById("herName").textContent = HER_NAME;
document.querySelectorAll("[data-her-name]").forEach(el => el.textContent = HER_NAME);
document.getElementById("yourName").textContent = YOUR_NAME;

const music = document.getElementById("backgroundMusic");

music.loop = true;

document.addEventListener("click", function startMusic() {
    if (music.paused) {
        music.play().catch(error => {
            console.log("Music playback requires interaction.");
        });
    }
}, { once: true });

const cake = document.getElementById("cakeButton");
const finalMessage = document.getElementById("finalMessage");
const cakeHint = document.getElementById("cakeHint");
cake.addEventListener("click", () => {
  cake.classList.add("blown");
  cakeHint.textContent = "Wish sent to the universe. ✨";
  finalMessage.hidden = false;
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("span");
    heart.textContent = ["♥", "✦", "♡"][i % 3];
    heart.style.cssText = `position:fixed;left:${Math.random()*100}vw;top:${55+Math.random()*35}vh;color:${i%2 ? "#ff8caf" : "#ffd6e2"};font-size:${12+Math.random()*20}px;pointer-events:none;z-index:20;animation:rise 1.8s ease-out forwards`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1900);
  }
  cake.disabled = true;
});
