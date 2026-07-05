/* ======================================
   Open Letter
====================================== */

function openLetter() {

    const button = document.querySelector("button");

    button.innerHTML = "Opening... ❤️";

    button.disabled = true;

    setTimeout(() => {

        window.location.href = "letter.html";

    }, 1200);

}

/* ======================================
   Floating Hearts
====================================== */

const heartContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = Math.random() > 0.5 ? "❤" : "💕";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (20 + Math.random() * 25) + "px";

    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

setInterval(createHeart, 350);

/* ======================================
   Card Fade
====================================== */

window.addEventListener("load", () => {

    document.querySelector(".glass-card").style.opacity = "1";

});

/* ======================================
   Button Click Animation
====================================== */

const btn = document.querySelector("button");

btn.addEventListener("click", () => {

    btn.style.transform = "scale(.95)";

    setTimeout(() => {

        btn.style.transform = "";

    }, 150);

});

/* ======================================
   Console Message ❤️
====================================== */

console.log("Happy Monthsary ❤️");

/* ======================================
   Final Surprise
====================================== */

function showLove(){

const msg=document.getElementById("hiddenMessage");

msg.innerHTML="❤️ Forever & Always ❤️";

msg.style.opacity="1";

createConfetti();

}

/* ======================================
   Confetti Hearts
====================================== */

function createConfetti(){

for(let i=0;i<80;i++){

const heart=document.createElement("div");

heart.innerHTML="❤️";

heart.className="heart";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(15+Math.random()*30)+"px";

heart.style.animationDuration=(3+Math.random()*4)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},7000);

}

}

/* ======================================
   Typewriter Love Letter
====================================== */

const loveLetter = `

Happy Monthsary, My Love ❤️

Thank you for staying by my side through every smile, every challenge, and every unforgettable moment we've shared.

Every day with you is another beautiful chapter in my life.

Your smile makes my heart smile.

Your laugh is my favorite sound.

Your hugs are my favorite place.

Thank you for loving me even when I'm not perfect.

I promise to keep choosing you.

To respect you.

To support you.

To make you smile.

To protect your heart.

I know our journey won't always be easy,

but I promise I'll never stop trying.

No matter where life takes us,

I hope it's always with you.

Thank you for being my greatest blessing.

Happy Monthsary, Baby.

I love you today.

I will love you tomorrow.

And I'll continue loving you every day after that.

Forever Yours,

❤️ Jayson ❤️

`;

const letterElement = document.getElementById("letter");

if(letterElement){

let index = 0;

function typeLetter(){

    if(index < loveLetter.length){

        letterElement.innerHTML += loveLetter.charAt(index);

        index++;

        setTimeout(typeLetter,35);

    }

}

typeLetter();

}

/* ======================================
   Music
====================================== */

function toggleMusic(){

const music=document.getElementById("bgmusic");

const btn=document.querySelector(".music-btn");

if(!music) return;

if(music.paused){

music.play();

btn.innerHTML="⏸ Pause Music";

}else{

music.pause();

btn.innerHTML="🎵 Play Music";

}

}

/* ======================================
   Relationship Counter
====================================== */

// CHANGE THIS DATE
const startDate = new Date("11 - 05 - 26");

const counter = document.getElementById("counter");

if(counter){

function updateCounter(){

const now = new Date();

const diff = now - startDate;

const days = Math.floor(diff/(1000*60*60*24));

counter.innerHTML = `❤️ Together for ${days} days ❤️`;

}

updateCounter();

}