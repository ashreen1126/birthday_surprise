
/* ==========================
   SCREEN NAVIGATION
========================== */

function goToScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* ==========================
   PASSWORD
========================== */

function checkPassword() {

    const enteredPassword =
        document.getElementById("passwordInput").value;

    const errorMessage =
        document.getElementById("errorMessage");

    const correctPassword = "261106";

    if (enteredPassword === correctPassword) {

        errorMessage.innerHTML = "";

        document.getElementById("passwordInput").value = "";

        goToScreen("birthdayScreen");

        launchConfetti();

    } else {

        errorMessage.innerHTML =
            "Wrong password! Try again, birthday girl 😂";

        document.getElementById("passwordInput").value = "";

    }

}


/* ENTER KEY */

document.getElementById("passwordInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {
            checkPassword();
        }

    });


/* ==========================
   PHOTO REVEAL
========================== */

function revealPhotos() {

    goToScreen("galleryScreen");

    launchConfetti();

}


/* ==========================
   FLOATING EMOJIS
========================== */

const emojiContainer =
    document.getElementById("emojiContainer");

const floatingEmojis = [
    "💗", "🎀", "✨", "💕", "🌸", "🎉"
];


function createFloatingEmoji() {

    const emoji = document.createElement("div");

    emoji.className = "floating-emoji";

    emoji.innerHTML = floatingEmojis[
        Math.floor(Math.random() * floatingEmojis.length)
    ];

    emoji.style.left = Math.random() * 100 + "vw";

    emoji.style.fontSize =
        (Math.random() * 20 + 15) + "px";

    emoji.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    emojiContainer.appendChild(emoji);

    setTimeout(() => {
        emoji.remove();
    }, 10000);

}


setInterval(createFloatingEmoji, 700);


/* ==========================
   CONFETTI
========================== */

function launchConfetti() {

    const confettiEmojis = [
        "🎉", "🎊", "💗", "✨", "🌸", "💕", "🎀"
    ];

    for (let i = 0; i < 70; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.innerHTML = confettiEmojis[
            Math.floor(Math.random() * confettiEmojis.length)
        ];

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.fontSize =
            (Math.random() * 20 + 10) + "px";

        confetti.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);

    }

}


/* ==========================
   PHOTO ZOOM
========================== */

function openPhoto(photoPath) {

    const lightbox =
        document.getElementById("photoLightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    lightboxImage.src = photoPath;

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";

}


function closePhoto() {

    const lightbox =
        document.getElementById("photoLightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    lightbox.classList.remove("show");

    lightboxImage.src = "";

    document.body.style.overflow = "auto";

}


/* ESCAPE TO CLOSE PHOTO */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closePhoto();
    }

});
