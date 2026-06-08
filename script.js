
setInterval(() => {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.top = "100vh";

    heart.style.fontSize = "24px";

    heart.style.opacity = "0.8";

    heart.style.pointerEvents = "none";

    heart.style.animation = "floatingHeart 5s linear";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);

}, 700);
function showMessage(){

    document.body.classList.add("fade-out");

    setTimeout(() => {

        window.location.href = "surprise.html";

    },1000);

}