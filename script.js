// ================================
// HAPPY DECEMBER 🖤
// AETHER → PANASEAKU
// BLACK ROMANTIC EDITION
// ================================


// ELEMENTS

const openBtn = document.getElementById("openBtn");
const opening = document.getElementById("opening");
const mainContent = document.getElementById("mainContent");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

const memoryBtn = document.getElementById("memoryBtn");


// ================================
// OPEN WEBSITE
// ================================

openBtn.addEventListener("click", async () => {

    // PLAY MUSIC

    try {

        await music.play();
        musicBtn.innerHTML = "⏸ Pause Music";

    } catch(error) {

        console.log("Music playback failed:", error);

    }


    // DARK ROMANTIC PARTICLES

    for(let i = 0; i < 90; i++){

        const item = document.createElement("div");

        const icons = [
            "🖤",
            "♡",
            "✦",
            "✧",
            "✨",
            "⋆",
            "♥"
        ];

        item.innerHTML =
            icons[Math.floor(Math.random() * icons.length)];

        item.classList.add("falling");

        item.style.left =
            Math.random() * 100 + "vw";

        item.style.fontSize =
            (Math.random() * 20 + 12) + "px";

        item.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 5500);

    }


    // OPENING TRANSITION

    setTimeout(() => {

        opening.style.opacity = "0";
        opening.style.transition = "1.2s ease";

        setTimeout(() => {

            opening.style.display = "none";

            mainContent.style.display = "block";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 1200);

    }, 1000);

});


// ================================
// MEMORY BUTTON
// ================================

memoryBtn.addEventListener("click", () => {

    document.getElementById("memories").scrollIntoView({
        behavior: "smooth"
    });

});


// ================================
// MUSIC CONTROL
// ================================

musicBtn.addEventListener("click", async () => {

    if(music.paused){

        try {

            await music.play();

            musicBtn.innerHTML = "⏸ Pause Music";

        } catch(error){

            console.log("Music playback failed:", error);

        }

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵 Play Music";

    }

});


// ================================
// AUTO SLIDER
// ================================

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;


function showSlide(index){

    if(!slides.length) return;

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");

    if(dots[index]){
        dots[index].classList.add("active");
    }

}


// AUTO CHANGE

setInterval(() => {

    if(!slides.length) return;

    currentSlide++;

    if(currentSlide >= slides.length){
        currentSlide = 0;
    }

    showSlide(currentSlide);

}, 3500);


// ================================
// FLOATING DARK HEARTS
// ================================

const heartsContainer = document.querySelector(".hearts");


function createHeart(){

    if(!heartsContainer) return;

    const heart = document.createElement("div");

    heart.classList.add("heart");

    const icons = [
        "♡",
        "🖤",
        "✦",
        "✧",
        "♥"
    ];

    heart.innerHTML =
        icons[Math.floor(Math.random() * icons.length)];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 6 + 9 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 16000);

}


// CREATE EVERY 900MS

setInterval(createHeart, 900);


// ================================
// INITIAL
// ================================

showSlide(0);


// ================================
// HAPPY DECEMBER
// MADE WITH LOVE BY AETHER 🖤
// ================================
