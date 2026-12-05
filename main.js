const getTrickBtn = document.getElementById('trickBtn');
const container = document.getElementById('output');
const timerDisplay = document.getElementById('timerDisplay');
const presetBtns = document.querySelectorAll('.preset-btn');

let tricks = [
    "Tre Flip",
    "Hardflip",
    "Varial Heelflip",
    "Frontside Heelflip",
    "bs Kickflip",
    "Bigflip",
    "bs Bigspin",
    "Fs Bigspin",
    "Fakie Tre Flip",
    "Fakie Bigspin",
    "Fakie Hardflip",
    "Half-Cab Flip",
    "Full Cab",
    "Nollie Kickflip",
    "Nollie Heelflip",
    "Nollie Frontside 180",
    "Nollie bs 180",
    "Nollie Bigspin",
    "Nollie Varial Kickflip",
    "Switch Kickflip",
    "Switch Heelflip",
    "Switch Frontside Flip",
    "Switch Frontside 180",
    "Switch bs 180"
];

let countdownInterval = null;
let currentSeconds = 300; 
let endtime;

function getTime() {
    return Date.now() % 86400000;
}

function formatTime(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function updateTimerDisplay() {
    timerDisplay.textContent = formatTime(currentSeconds);
    if (currentSeconds <= 10 && currentSeconds > 0) {
        timerDisplay.classList.add('time-low');
    } else {
        timerDisplay.classList.remove('time-low');
    }
}

function startTimer() {
    clearInterval(countdownInterval);
    updateTimerDisplay();

    countdownInterval = setInterval(() => {
        if (endtime - getTime() > 0) {
            currentSeconds = Math.ceil((endtime - getTime()) / 1000);
            updateTimerDisplay();
        } else {
            clearInterval(countdownInterval);
            timerDisplay.textContent = "00:00";
            timerDisplay.classList.add('time-low');
        }
    }, 1000);
}

presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        presetBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentSeconds = parseInt(btn.dataset.seconds);
        clearInterval(countdownInterval);
        updateTimerDisplay();
        timerDisplay.classList.remove('time-low');
    });
});

getTrickBtn.addEventListener('pointerup', () => {
    const activePreset = document.querySelector('.preset-btn.active');
    if (activePreset) {
        currentSeconds = parseInt(activePreset.dataset.seconds);
        endtime = getTime() + currentSeconds * 1000;
    }

    container.textContent = tricks[Math.floor(Math.random() * tricks.length)];

    startTimer();
});

// Open new page/section logic
const swipeTrack = document.getElementById('swipeTrack');
const dots = document.querySelectorAll('.dot');

swipeTrack.addEventListener('scroll', () => {
    const activeIndex = Math.round(swipeTrack.scrollLeft / swipeTrack.clientWidth);
    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === activeIndex);
    });
});

dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
        swipeTrack.scrollTo({
            left: swipeTrack.clientWidth * idx,
            behavior: 'smooth'
        });
    });
});
