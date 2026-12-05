
const starContainer = document.getElementById("stars");

for (let i = 0; i < 85; i++) {

    const star = document.createElement("span");

    star.className = "star";
    star.textContent = "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.fontSize =
        (Math.random() * 8 + 4) + "px";

    star.style.animationDelay =
        Math.random() * 3 + "s";

    starContainer.appendChild(star);
}

// ENTER RISHAAAA'S UNIVERSE

const enterBtn = document.getElementById("enterBtn");
const welcomeScreen = document.querySelector(".welcome");
const letterScreen = document.getElementById("letterScreen");

enterBtn.addEventListener("click", () => {
    welcomeScreen.style.display = "none";
    letterScreen.classList.add("show");
});

// ENVELOPE CLICK


const envelopeBtn = document.getElementById("envelopeBtn");
const letterCard = document.getElementById("letterCard");

envelopeBtn.addEventListener("click", () => {
    letterCard.classList.add("open");

    envelopeBtn.style.display = "none";

    document.querySelector(".tap-text").style.display = "none";

    letterCard.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

