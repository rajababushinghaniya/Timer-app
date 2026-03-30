let timer;
let total = 0;

const tick = document.getElementById("tickSound");

function updateDisplay() {
    let m = Math.floor(total / 60);
    let s = total % 60;

    document.getElementById("min").innerText = String(m).padStart(2, '0');
    document.getElementById("sec").innerText = String(s).padStart(2, '0');
}

function start() {
    let m = parseInt(document.getElementById("inputMin").value) || 0;
    let s = parseInt(document.getElementById("inputSec").value) || 0;

    total = m * 60 + s;

    if (total <= 0) {
        alert("Time daalo bhai 😅");
        return;
    }

    clearInterval(timer);

    timer = setInterval(() => {
        if (total <= 0) {
            clearInterval(timer);
            tick.pause();
            alert("⏰ Time Up!");
            return;
        }

        total--;
        updateDisplay();

        // Tick sound
        tick.currentTime = 0;
        tick.play();

    }, 1000);
}

function reset() {
    clearInterval(timer);
    tick.pause();
    total = 0;
    updateDisplay();
}

// Round Clock (Live)
function updateClock() {
    let now = new Date();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    document.getElementById("clock").innerText =
        `${h}:${m}:${s}`;
}

setInterval(updateClock, 1000);
updateClock();
updateDisplay();