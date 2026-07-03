/* =========================
   SCREEN NAVIGATION
========================= */

const screens = document.querySelectorAll(".screen");

function showScreen(id) {
    const targetScreen = document.getElementById(id);
    if (targetScreen) {
        screens.forEach(s => s.classList.remove("active"));
        targetScreen.classList.add("active");
    } else {
        console.warn(`Screen with id "${id}" not found.`);
    }
}

/* =========================
   ELEMENTS
========================= */

const introButton = document.getElementById("introButton");
const continueButton = document.getElementById("continueButton");
const nextButton = document.getElementById("nextButton");
const ticketButton = document.getElementById("ticketButton");
const toGalleryButton = document.getElementById("toGalleryButton");
const finalButton = document.getElementById("finalButton");
const restartButton = document.getElementById("restartButton");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

const typewriter = document.getElementById("typewriter");

/* =========================
   INTRO → STORY
========================= */

if (introButton) {
    introButton.addEventListener("click", () => {
        showScreen("storyScreen");
        startTypewriter();
    });
}

/* =========================
   TYPEWRITER
========================= */

let typewriterInterval;

function startTypewriter() {
    if (!typewriter) return;

    const text = "Hi Lovey... I hope you like it.";
    let i = 0;

    clearInterval(typewriterInterval);
    typewriter.innerHTML = "";

    typewriterInterval = setInterval(() => {
        if (i < text.length) {
            typewriter.innerHTML += text[i];
            i++;
        } else {
            clearInterval(typewriterInterval);
        }
    }, 50);
}

/* =========================
   STORY → QUESTION
========================= */

if (continueButton) {
    continueButton.addEventListener("click", () => {
        showScreen("questionScreen");
    });
}

/* =========================
   YES / NO SYSTEM
========================= */

let yesScale = 1;

if (yesButton) {
    yesButton.addEventListener("click", () => {
        // I-reset ang inline styles ng Yes button para sa susunod na screen
        yesButton.style.position = "";
        yesButton.style.inset = "";
        yesButton.style.width = "";
        yesButton.style.height = "";
        yesButton.style.borderRadius = "";
        yesButton.style.zIndex = "";
        yesButton.style.fontSize = "";
        yesButton.style.display = "";
        yesButton.style.transform = "scale(1)";
        yesScale = 1; 

        showScreen("successScreen");
    });
}

/* =========================
   NO BUTTON — PURE TRANSFORMATION (HINDING-HINDI MAWAWALA)
========================= */

if (noButton) {
    // Mas mabilis na transition para sa mobile responsive touch
    noButton.style.transition = "transform 0.12s ease-out"; 
    noButton.style.zIndex = "9999"; 
}

let noCooldown = false;

function moveNo() {
    if (noCooldown || !noButton || !yesButton) return;
    noCooldown = true;

    // Kunin ang kasalukuyang laki ng viewport ng cellphone
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Kalkulahin ang limitasyon ng pwedeng itakbo (40% ng lapad/taas ng screen para laging nasa gitnang zone at visible)
    const rangeX = vw * 0.35;
    const rangeY = vh * 0.35;

    // Mag-generate ng random na distansya (pwedeng negative o positive para pabalik-balik)
    // Pero may minimum distance para siguradong lumalayo sa daliri
    let randomX = (Math.random() - 0.5) * 2 * rangeX;
    let randomY = (Math.random() - 0.5) * 2 * rangeY;

    // Siguraduhing may sapat na galaw (iwas iwas-tae na galaw)
    if (Math.abs(randomX) < 40) randomX = randomX < 0 ? -60 : 60;
    if (Math.abs(randomY) < 40) randomY = randomY < 0 ? -60 : 60;

    // I-apply ang galaw gamit ang translate (hindi masisira ang unang pagkakatabi nila sa CSS)
    noButton.style.transform = `translate(${randomX}px, ${randomY}px)`;

    // Patuloy sa paglaki si YES habang hinahabol si NO
    yesScale += 0.25;
    yesButton.style.transform = `scale(${yesScale})`;

    // FULL TAKEOVER: Kapag dambuhala na si YES, sasakupin na ang buong screen
    if (yesScale > 6) {
        yesButton.style.position = "center";
        yesButton.style.inset = "0";
        yesButton.style.width = "100%";
        yesButton.style.height = "100%";
        yesButton.style.borderRadius = "0";
        yesButton.style.zIndex = "10000";
        yesButton.style.fontSize = "2.5rem";
        yesButton.style.display = "flex";
        yesButton.style.alignItems = "center";
        yesButton.style.justifyContent = "center";
        yesButton.innerText = "YES ❤️";

        noButton.style.visibility = "hidden";
        noButton.style.opacity = "0";
    }

    setTimeout(() => {
        noCooldown = false;
    }, 100); // Sobrang bilis na cooldown para walang kawala sa mobile chase
}

/* EVENTS */
if (noButton) {
    noButton.addEventListener("mouseenter", moveNo);

    noButton.addEventListener("touchstart", (e) => {
        e.preventDefault(); // Iwas double-trigger o kung ano-anong kislap sa Safari/Chrome mobile
        moveNo();
    }, { passive: false });

    noButton.addEventListener("click", moveNo);
}

/* =========================
   SUCCESS FLOWS
========================= */

if (nextButton) {
    nextButton.addEventListener("click", () => {
        showScreen("ticketScreen");
    });
}

if (ticketButton) {
    ticketButton.addEventListener("click", () => {
        showScreen("letterScreen");
    });
}

if (toGalleryButton) {
    toGalleryButton.addEventListener("click", () => {
        showScreen("galleryScreen");
    });
}

if (finalButton) {
    finalButton.addEventListener("click", () => {
        showScreen("endScreen");
    });
}

/* =========================
   REPLAY
========================= */

if (restartButton) {
    restartButton.addEventListener("click", () => {
        location.reload();
    });
}

/* =========================
   INITIAL STATE
========================= */

showScreen("introScreen");