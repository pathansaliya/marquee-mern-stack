
// ========================================
// AOS
// ========================================

AOS.init();


// ========================================
// VIDEO
// ========================================

const video = document.getElementById("introVideo");

if (video) {

    video.addEventListener("ended", () => {

        window.location.href = "home.html";

    });

}


// ========================================
// FOLLOW MOUSE CARD
// ========================================

const card = document.querySelector(".card");

document.addEventListener("mousemove", (event) => {

    if (!card) return;

    const { clientX, clientY } = event;

    card.style.left = clientX + 10 + "px";
    card.style.top = clientY + 10 + "px";

    card.style.opacity = "1";

});


// ========================================
// MENU
// ========================================

const menu = document.getElementById("menu");

if (menu) {

    menu.addEventListener("mouseenter", () => {

        menu.textContent = "OPEN";

    });


    menu.addEventListener("mouseleave", () => {

        menu.textContent = "MENU";

    });

}


// ========================================
// DARK / LIGHT MODE
// ========================================

const mode = document.getElementById("mode");

if (mode) {

    mode.addEventListener("click", () => {

        console.log("mode clicked");

        document.body.classList.toggle("dark");


        if (document.body.classList.contains("dark")) {

            mode.textContent = "LIGHT MODE";

        } else {

            mode.textContent = "DARK MODE";

        }

    });

}
