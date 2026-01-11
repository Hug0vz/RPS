document.getElementsByTagName("h1")[0].style.fontSize = "6vw";

function ro() {
let options = ["📄", "✂️", "🪨"]
let randomIndex = Math.floor(Math.random() * options.length);
document.getElementById("result").innerText = options[randomIndex];
}