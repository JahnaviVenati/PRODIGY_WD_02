// DOM Elements
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const millisecondsEl = document.getElementById('milliseconds');
const lapsList = document.getElementById('laps');

let startTime = 0;
let elapsedTime = 0;
let timerInterval;

// Start function
function startTimer() {
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(updateDisplay, 10);
}

// Pause function
function pauseTimer() {
    clearInterval(timerInterval);
    elapsedTime = Date.now() - startTime;
}

// Reset function
function resetTimer() {
    clearInterval(timerInterval);
    elapsedTime = 0;
    updateDisplay();
    lapsList.innerHTML = '';
}

// Update display
function updateDisplay() {
    elapsedTime = Date.now() - startTime;
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);

    minutesEl.textContent = padTime(minutes);
    secondsEl.textContent = padTime(seconds);
    millisecondsEl.textContent = padTime(milliseconds);
}

// Helper to pad time
function padTime(unit) {
    return unit.toString().padStart(2, '0');
}

// Lap function
function recordLap() {
    const lapTime = `${minutesEl.textContent}:${secondsEl.textContent}:${millisecondsEl.textContent}`;
    const li = document.createElement('li');
    li.textContent = lapTime;
    lapsList.appendChild(li);
}

// Event Listeners
document.getElementById('start').addEventListener('click', startTimer);
document.getElementById('pause').addEventListener('click', pauseTimer);
document.getElementById('reset').addEventListener('click', resetTimer);
document.getElementById('lap').addEventListener('click', recordLap);
