
let seconds = 0;
let minutes = 0;
let hours = 0;

let interval = null;

const timer = document.getElementById("timer");

function updateTimer() {

    seconds++;

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    let h = String(hours).padStart(2, "0");
    let m = String(minutes).padStart(2, "0");
    let s = String(seconds).padStart(2, "0");

    timer.textContent = `${h}:${m}:${s}`;
}

// Start button
document.getElementById("start").addEventListener("click", function() {

    if (interval !== null) {
        return;
    }

    interval = setInterval(updateTimer, 1000);
});

// Pause button
document.getElementById("pause").addEventListener("click", function() {

    clearInterval(interval);
    interval = null;
});

// Reset button
document.getElementById("reset").addEventListener("click", function() {

    clearInterval(interval);

    interval = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    timer.textContent = "00:00:00";
});
