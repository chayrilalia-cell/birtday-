function blowCandle() {
  const flame = document.getElementById("flame");

  flame.classList.add("blow");

  setTimeout(() => {
    flame.style.display = "none";
  }, 500);
}
window.addEventListener("click", () => {
  const music = document.getElementById("music");
  music.muted = false;
  music.play();
}, { once: true });