function openLetter() {
  const envelope = document.getElementById("envelope");
  const letter = document.getElementById("letter");
  const music = document.getElementById("bgMusic");

  envelope.style.display = "none";
  letter.style.display = "block";

  // trigger scatter animation
  setTimeout(() => {
    letter.classList.add("show");
  }, 100);

  music.play();
}

function closeLetter() {
  const envelope = document.getElementById("envelope");
  const letter = document.getElementById("letter");

  letter.classList.remove("show");
  letter.style.display = "none";
  envelope.style.display = "block";
}
