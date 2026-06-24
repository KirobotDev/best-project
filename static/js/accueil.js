const page = document.getElementById("page");

window.addEventListener("click", () => {
    page.style.opacity = "0";

    setTimeout(() => {
        window.location.href = "accueil.html";
    }, 2000);
});