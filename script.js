let min = 0;
let sec = 0;
let ms = 0;
let timer = null;
let running = false;
let lapNumber = 1;

function updateDisplay() {
  document.getElementById("display").innerText =
    String(min).padStart(2, "0") +
    ":" +
    String(sec).padStart(2, "0") +
    ":" +
    String(ms).padStart(3, "0");
}

function start() {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      ms += 10;

      if (ms === 1000) {
        ms = 0;
        sec++;
      }

      if (sec === 60) {
        sec = 0;
        min++;
      }

      updateDisplay();
    }, 10);
  }
}

function pause() {
  clearInterval(timer);
  running = false;
}

function stop() {
  pause();
}

function reset() {
  stop();
  min = 0;
  sec = 0;
  ms = 0;
  lapNumber = 1;
  document.getElementById("laps").innerHTML = "";
  updateDisplay();
}

function lap() {
  if (running) {
    const li = document.createElement("li");
    li.innerText =
      "Lap " +
      lapNumber++ +
      " → " +
      String(min).padStart(2, "0") +
      ":" +
      String(sec).padStart(2, "0") +
      ":" +
      String(ms).padStart(3, "0");

    document.getElementById("laps").appendChild(li);
  }
}
