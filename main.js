const getTrickBtn = document.getElementById('trickBtn');
const container = document.getElementById('output');
const timerDisplay = document.getElementById('timerDisplay');
const presetBtns = document.querySelectorAll('.preset-btn');
const trickListUI = document.getElementById('trick-list');
const trickFormUI = document.getElementById('trickForm');
const trickSubmitInput = document.getElementById('trickInput')

let tricksPreset = [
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

let tricks = JSON.parse(localStorage.getItem('tricks')) || tricksPreset;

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

let crossIcon = `
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="square">
        <line x1="2" y1="2" x2="10" y2="10"></line>
        <line x1="10" y1="2" x2="2" y2="10"></line>
    </svg>
`;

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

function renderList() {
    trickListUI.innerHTML = '';
    tricks.forEach((trick, index) => {
        let el = document.createElement('li');
        el.classList.add('trick-item');

        let name = document.createElement('span');
        name.textContent = trick;

        let delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.classList.add('delete-btn');
        delBtn.innerHTML = crossIcon;

        delBtn.setAttribute('aria-label', `Delete ${trick}`);

        let confirmTimeout;

        delBtn.addEventListener('click', () => {
            if (!delBtn.classList.contains('confirming')) {
                document.querySelectorAll('.delete-btn.confirming').forEach(btn => {
                    btn.classList.remove('confirming');
                    btn.innerHTML = crossIcon;
                });

                delBtn.classList.add('confirming');
                delBtn.textContent = 'SURE?';

                confirmTimeout = setTimeout(() => {
                    delBtn.classList.remove('confirming');
                    delBtn.innerHTML = crossIcon;
                }, 2500);
            } else {
                clearTimeout(confirmTimeout);
                tricks.splice(index, 1);
                localStorage.setItem('tricks', JSON.stringify(tricks));
                renderList();
            }
        });

        el.append(name, delBtn);
        trickListUI.append(el);
    });
}



renderList();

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

trickFormUI.addEventListener('submit', (e) => {
    e.preventDefault();
    tricks.unshift(trickSubmitInput.value);
    localStorage.setItem('tricks', JSON.stringify(tricks));
    renderList();
    trickSubmitInput.value = '';
})

// Open new page/section logic
const swipeTrack = document.getElementById('swipeTrack');
const dots = document.querySelectorAll('.dot');
const realSlides = Array.from(swipeTrack.querySelectorAll('.card-slide'));
const totalReal = realSlides.length;

const firstClone = realSlides[0].cloneNode(true);
const lastClone = realSlides[totalReal - 1].cloneNode(true);
firstClone.classList.add('clone');
lastClone.classList.add('clone');

firstClone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
lastClone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));

swipeTrack.appendChild(firstClone);
swipeTrack.insertBefore(lastClone, realSlides[0]);

function jumpToIndex(trackIndex) {
    swipeTrack.style.scrollBehavior = 'auto';
    swipeTrack.scrollLeft = swipeTrack.clientWidth * trackIndex;
    swipeTrack.style.scrollBehavior = 'smooth';
}

jumpToIndex(1);

let scrollEndTimer;
swipeTrack.addEventListener('scroll', () => {
    const slideWidth = swipeTrack.clientWidth;
    if (!slideWidth) return;

    const rawIndex = Math.round(swipeTrack.scrollLeft / slideWidth);

    let realIndex = rawIndex - 1;
    if (rawIndex === 0) realIndex = totalReal - 1;
    if (rawIndex === totalReal + 1) realIndex = 0;

    dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === realIndex);
    });

    clearTimeout(scrollEndTimer);
    scrollEndTimer = setTimeout(() => {
        if (rawIndex === 0) {
            jumpToIndex(totalReal);
        } else if (rawIndex === totalReal + 1) {
            jumpToIndex(1);
        }
    }, 90);
});

dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
        swipeTrack.scrollTo({
            left: swipeTrack.clientWidth * (idx + 1),
            behavior: 'smooth'
        });
    });
});

window.addEventListener('resize', () => {
    const activeDotIdx = Array.from(dots).findIndex(d => d.classList.contains('active'));
    jumpToIndex((activeDotIdx >= 0 ? activeDotIdx : 0) + 1);
});
