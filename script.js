const SECRET_CODE = "amoamiluna2102"; // Cambia esta clave por la que quieras

const lockScreen = document.getElementById("lockScreen");
const menuScreen = document.getElementById("menuScreen");
const passwordForm = document.getElementById("passwordForm");
const codeInput = document.getElementById("codeInput");
const errorMsg = document.getElementById("errorMsg");
const contentScreens = document.querySelectorAll(".content-screen");
const menuButtons = document.querySelectorAll(".menu-card");
const backButtons = document.querySelectorAll(".back-btn");
const audioPlayers = document.querySelectorAll("audio");
const audioFileInputs = document.querySelectorAll(".audio-file");

audioPlayers.forEach((player) => {
  player.addEventListener("play", () => {
    audioPlayers.forEach((otherPlayer) => {
      if (otherPlayer !== player) otherPlayer.pause();
    });
  });
});

audioFileInputs.forEach((input) => {
  input.addEventListener("change", () => {
    const file = input.files[0];
    if (!file) return;

    const player = input.closest(".song-item").querySelector("audio");
    if (player.dataset.localAudio) URL.revokeObjectURL(player.dataset.localAudio);
    const audioUrl = URL.createObjectURL(file);
    player.dataset.localAudio = audioUrl;
    player.src = audioUrl;
    player.load();
  });
});

function showScreen(screenToShow) {
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("hidden", screen !== screenToShow);
  });
}

passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (codeInput.value.trim() === SECRET_CODE) {
    errorMsg.textContent = "";
    showScreen(menuScreen);
  } else {
    errorMsg.textContent = "Clave incorrecta, inténtalo de nuevo.";
    codeInput.focus();
  }
});

menuButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetScreen = document.getElementById(button.dataset.screen);
    if (targetScreen) showScreen(targetScreen);
  });
});

backButtons.forEach((button) => {
  button.addEventListener("click", () => {
    audioPlayers.forEach((player) => player.pause());
    showScreen(menuScreen);
  });
});

const toggleLetter = document.getElementById("toggleLetter");
const letterBody = document.getElementById("letterBody");
const letterHint = document.getElementById("letterHint");

toggleLetter.addEventListener("click", () => {
  const isOpen = toggleLetter.getAttribute("aria-expanded") !== "true";
  toggleLetter.setAttribute("aria-expanded", String(isOpen));
  letterBody.hidden = !isOpen;
  letterHint.textContent = isOpen ? "Toca para cerrar" : "Toca para abrir";
});
