const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");
const rsvpForm = document.getElementById("rsvpForm");
const calendarButton = document.getElementById("calendarButton");

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const weddingDate = new Date("2026-08-18T20:00:00+03:00");
let musicStarted = false;
let userPausedMusic = false;

function updateCountdown() {
    const now = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";
        return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
}

function revealOnScroll() {
    const cards = document.querySelectorAll(".reveal-card");

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
            }
        });
    }, {
        threshold: 0.2
    });

    cards.forEach(function (card) {
        observer.observe(card);
    });
}

async function startMusic() {
    if (!music || musicStarted || userPausedMusic) {
        return;
    }

    try {
        music.muted = false;
        music.volume = 1;
        await music.play();

        musicStarted = true;
        musicButton.textContent = "Mettre en pause";
    } catch (error) {
        console.log("Musique bloquee par le navigateur :", error);
    }
}

function registerMusicStart() {
    document.addEventListener("touchstart", startMusic, { passive: true });
    document.addEventListener("touchmove", startMusic, { passive: true });
    document.addEventListener("pointerdown", startMusic, { passive: true });
    document.addEventListener("click", startMusic);
    document.addEventListener("scroll", startMusic, { passive: true });
    window.addEventListener("scroll", startMusic, { passive: true });
}

updateCountdown();
setInterval(updateCountdown, 1000);
revealOnScroll();
registerMusicStart();

musicButton.addEventListener("click", async function () {
    if (!music) {
        musicButton.textContent = "Musique absente";
        return;
    }

    try {
        if (music.paused) {
            userPausedMusic = false;
            music.muted = false;
            music.volume = 1;
            await music.play();

            musicStarted = true;
            musicButton.textContent = "Mettre en pause";
        } else {
            music.pause();

            musicStarted = false;
            userPausedMusic = true;
            musicButton.textContent = "Lancer la musique";
        }
    } catch (error) {
        musicButton.textContent = "Réessayer";
        console.log("Erreur musique :", error);
    }
});

calendarButton.addEventListener("click", function () {
    const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Sarah David Wedding//FR",
        "BEGIN:VEVENT",
        "UID:sarah-david-wedding-20260818@example.com",
        "DTSTAMP:20260520T092600Z",
        "DTSTART:20260818T170000Z",
        "DTEND:20260818T220000Z",
        "SUMMARY:Mariage Sarah & David",
        "LOCATION:Chateau de Belle-Rive",
        "DESCRIPTION:Mariage de Sarah et David - Houppa, reception et soiree.",
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "mariage-sarah-david.ics";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
});

rsvpForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const presence = document.getElementById("guestPresence").value;
    const eventChoice = document.getElementById("guestEvent").value;
    const adults = document.getElementById("guestNumber").value || "0";
    const children = document.getElementById("guestChildren").value || "0";
    const message = document.getElementById("guestMessage").value.trim() || "Aucune precision";

    const text = [
        "Bonjour, voici ma reponse pour le mariage de Sarah & David :",
        "",
        "Nom : " + name,
        "Presence : " + presence,
        "Evenement : " + eventChoice,
        "Nombre d'adultes : " + adults,
        "Nombre d'enfants : " + children,
        "Message : " + message
    ].join("\n");

    const whatsappLink = "https://wa.me/972534235534?text=" + encodeURIComponent(text);
    window.open(whatsappLink, "_blank");
});