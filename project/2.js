const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const question = document.getElementById("question");

const messages = [
    "Are you sure? 😢",
    "Think again 💔",
    "Pleaseee 🥺",
    "You can't escape 😏",
    "Okay last chance 😭"
];

let msgIndex = 0;

// keep NO button always visible
noBtn.style.position = "fixed";
noBtn.style.zIndex = "1000";

function moveNoButton() {
    const padding = 2;

    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;

    question.innerText = messages[msgIndex];
    msgIndex = (msgIndex + 1) % messages.length;
}

noBtn.addEventListener("click", moveNoButton);
noBtn.addEventListener("touchstart", moveNoButton);

// 👉 REDIRECT ON YES CLICK
yesBtn.addEventListener("click", () =>
{

window.location.href =

"yes.html";

});