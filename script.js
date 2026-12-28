const timeDisplay = document.getElementById("time");
const phaseDisplay = document.getElementById("phase");
const roundDisplay = document.getElementById("roundInfo");
const progress = document.getElementById("progress");

const radius = 130;
const circumference = 2 * Math.PI * radius;

progress.style.strokeDasharray = circumference;
progress.style.strokeDashoffset = 0;

let timer = null;
let running = false;

let exerciseTime;
let restTime;
let roundRestTime;
let totalRounds;

let currentRound = 1;
let currentPhase = "exercise";

let timeLeft = 0;
let phaseDuration = 0;

function beep(){

    const audio =
    new(window.AudioContext ||
    window.webkitAudioContext)();

    const osc =
    audio.createOscillator();

    const gain =
    audio.createGain();

    osc.connect(gain);
    gain.connect(audio.destination);

    osc.frequency.value = 1000;

    gain.gain.value = 0.15;

    osc.start();
    osc.stop(audio.currentTime + 0.15);
}

function loadSettings(){

    exerciseTime =
    Number(document.getElementById("exercise").value);

    restTime =
    Number(document.getElementById("rest").value);

    roundRestTime =
    Number(document.getElementById("roundRest").value);

    totalRounds =
    Number(document.getElementById("rounds").value);
}

function updateCircle(){

    const percent =
    timeLeft / phaseDuration;

    const offset =
    circumference -
    percent * circumference;

    progress.style.strokeDashoffset =
    offset;

    if(timeLeft > 10){

        progress.style.stroke = "#00ff00";

    }
    else if(timeLeft > 3){

        progress.style.stroke = "#ff9800";

    }
    else{

        progress.style.stroke = "#ff0000";
    }
}

function updateDisplay(){

    timeDisplay.textContent = timeLeft;

    roundDisplay.textContent =
    `Tour ${currentRound} / ${totalRounds}`;

    updateCircle();
}

function startExercise(){

    currentPhase = "exercise";

    phaseDisplay.textContent =
    "EXERCICE";

    timeLeft = exerciseTime;
    phaseDuration = exerciseTime;

    updateDisplay();
}

function finishWorkout(){

    clearInterval(timer);

    running = false;

    phaseDisplay.textContent =
    "SÉANCE TERMINÉE";

    timeDisplay.textContent = "0";
}

function nextRound(){

    if(currentRound >= totalRounds){

        finishWorkout();
        return;
    }

    if(roundRestTime > 0){

        currentPhase = "roundRest";

        phaseDisplay.textContent =
        "REPOS ENTRE TOURS";

        timeLeft = roundRestTime;
        phaseDuration = roundRestTime;

        updateDisplay();

    }else{

        currentRound++;
        startExercise();
    }
}

function nextPhase(){

    if(currentPhase === "exercise"){

        if(restTime > 0){

            currentPhase = "rest";

            phaseDisplay.textContent =
            "REPOS";

            timeLeft = restTime;
            phaseDuration = restTime;

            updateDisplay();

        }else{

            nextRound();
        }

    }else if(currentPhase === "rest"){

        nextRound();

    }else if(currentPhase === "roundRest"){

        currentRound++;
        startExercise();
    }
}

function tick(){

    timeLeft--;

    if(timeLeft > 0 && timeLeft <= 3){
        beep();
    }

    updateDisplay();

    if(timeLeft <= 0){
        nextPhase();
    }
}

document.getElementById("startBtn")
.addEventListener("click", () => {

    if(running) return;

    loadSettings();

    if(timeLeft === 0){

        currentRound = 1;
        startExercise();
    }

    timer = setInterval(tick, 1000);

    running = true;
});

document.getElementById("pauseBtn")
.addEventListener("click", () => {

    clearInterval(timer);

    running = false;
});

document.getElementById("resetBtn")
.addEventListener("click", () => {

    clearInterval(timer);

    running = false;

    loadSettings();

    currentRound = 1;

    timeLeft = exerciseTime;
    phaseDuration = exerciseTime;

    phaseDisplay.textContent = "PRÊT";

    progress.style.stroke = "#00ff00";
    progress.style.strokeDashoffset = 0;

    updateDisplay();
});

loadSettings();

timeLeft = exerciseTime;
phaseDuration = exerciseTime;

updateDisplay();