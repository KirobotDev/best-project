let image = document.getElementById("image");
let btn = document.getElementById("fastbtn");
let click1 = document.getElementById("backs");
let click2 = document.getElementById("backss");
let cgu = document.getElementById("cgu");



image.addEventListener("click", () => {
    window.location.href = "https://discord-decoration.art/";
});

btn.addEventListener("click", () => {
    btn.style.backgroundColor = "white";
    btn.style.color = "black";
    window.open("https://github.com/kirobotdev", "_blank");
});

click1.addEventListener("click", () => {
    window.open("https://github.com/Python-loving/WHITEWOLF-TOOLS", "_blank");
});

click2.addEventListener("click", () => {
    window.open("https://github.com/kirobotdev/fsk-lang", "_blank");
});

cgu.addEventListener("click", () => {
    window.location.href = "cgu.html";
});