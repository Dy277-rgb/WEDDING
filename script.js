// Wedding Date: 02 January 2027 at 6:00 AM
// Cambodia Time (UTC+7)

const weddingDate = new Date("2027-01-02T06:00:00+07:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    if (distance <= 0) {

        document.getElementById("countdown").innerHTML =
            "<h2>Happy Wedding Day! ❤️</h2>";

        clearInterval(timer);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
}

updateCountdown();

const timer = setInterval(updateCountdown, 1000);

// Background Music

const music = document.getElementById("weddingMusic");

const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function () {

    if (music.paused) {

        music.play();

        musicButton.innerHTML = "⏸ Pause Music";

    } else {

        music.pause();

        musicButton.innerHTML = "🎵 Play Music";

    }

});