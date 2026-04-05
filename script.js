const timeDisplay = document.getElementById("timeDisplay");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const clearLapsBtn = document.getElementById("clearLapsBtn");
const lapsList = document.getElementById("lapsList");

let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let lapCount = 0;

function formatTime(milliseconds) {
  const totalCentiseconds = Math.floor(milliseconds / 10);
  const centiseconds = totalCentiseconds % 100;
  const totalSeconds = Math.floor(totalCentiseconds / 100);
  const seconds = totalSeconds % 60;
  const totalMinutes = Math.floor(totalSeconds / 60);
  const minutes = totalMinutes % 60;
  const hours = Math.floor(totalMinutes / 60);

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(centiseconds).padStart(2, "0")}`;
}

function updateDisplay() {
  const currentElapsed = Date.now() - startTime + elapsedTime;
  timeDisplay.textContent = formatTime(currentElapsed);
}

function startStopwatch() {
  if (timerInterval) return;

  startTime = Date.now();
  timerInterval = setInterval(updateDisplay, 10);

  startBtn.disabled = true;
  pauseBtn.disabled = false;
  lapBtn.disabled = false;
}

function pauseStopwatch() {
  if (!timerInterval) return;

  clearInterval(timerInterval);
  timerInterval = null;
  elapsedTime += Date.now() - startTime;

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  lapBtn.disabled = true;
}

function resetStopwatch() {
  clearInterval(timerInterval);
  timerInterval = null;
  startTime = 0;
  elapsedTime = 0;
  lapCount = 0;
  timeDisplay.textContent = "00:00:00.00";

  startBtn.disabled = false;
  pauseBtn.disabled = true;
  lapBtn.disabled = true;

  clearLaps();
}

function recordLap() {
  if (!timerInterval) return;

  lapCount += 1;
  const lapTime = Date.now() - startTime + elapsedTime;

  const emptyState = document.getElementById("emptyState");
  if (emptyState) {
    emptyState.remove();
  }

  const lapItem = document.createElement("li");
  lapItem.className = "lap-item";
  lapItem.innerHTML = `
    <span class="lap-label">Lap ${lapCount}</span>
    <span class="lap-time">${formatTime(lapTime)}</span>
  `;

  lapsList.prepend(lapItem);
}

function clearLaps() {
  lapCount = 0;
  lapsList.innerHTML = '<li class="empty" id="emptyState">No laps recorded yet.</li>';
}

startBtn.addEventListener("click", startStopwatch);
pauseBtn.addEventListener("click", pauseStopwatch);
resetBtn.addEventListener("click", resetStopwatch);
lapBtn.addEventListener("click", recordLap);
clearLapsBtn.addEventListener("click", clearLaps);