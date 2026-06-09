const input = document.querySelector('.login_input');
const inputPlayer2 = document.querySelector('.login_input_player2');
const playButton = document.querySelector('.play_button');
const modeButton = document.querySelector('.mode_button');
const difficultyButton = document.querySelector('.difficulty_button');
const form = document.querySelector('.login_form');
const clickSound = document.querySelector('#click_sound');
const bgMusic = document.querySelector('#bg_music');
const musicToggle = document.querySelector('#music_toggle');
const musicProgress = document.querySelector('#music_progress');
const musicBar = document.querySelector('.music_bar');

localStorage.removeItem('player');
localStorage.removeItem('player2');

let isDragging = false;

const toggleMusic = () => {
    playClickSound();

    if (bgMusic.paused) {
        bgMusic.play();
    } else {
        bgMusic.pause();
    }
};

const updateMusicProgress = () => {
    if (!bgMusic.duration) return;

    const progress = (bgMusic.currentTime / bgMusic.duration) * 100;
    musicProgress.style.width = `${progress}%`;
};

const setMusicByClick = (event) => {
    if (!bgMusic.duration) return;

    const rect = musicBar.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const width = rect.width;

    const percentage = clickX / width;

    bgMusic.currentTime = percentage * bgMusic.duration;
};

const gameModes = ['1 Player', '2 Players'];
const difficulties = ['Normal', 'Hard'];

let currentModeIndex = 0;
let currentDifficultyIndex = 0;

const playClickSound = () => {
    const sound = clickSound.cloneNode(true);
    sound.volume = 1;
    sound.play();
};

const validateInput = () => {
    const player1Name = input.value.trim();
    const player2Name = inputPlayer2.value.trim();
    const currentMode = gameModes[currentModeIndex];

    if (currentMode === '2 Players') {
        if (player1Name.length >= 4 && player2Name.length >= 4) {
            playButton.removeAttribute('disabled');
        } else {
            playButton.setAttribute('disabled', '');
        }
    } else {
        if (player1Name.length >= 4) {
            playButton.removeAttribute('disabled');
        } else {
            playButton.setAttribute('disabled', '');
        }
    }
};

const updateModeButton = () => {
    const currentMode = gameModes[currentModeIndex];
    modeButton.textContent = `Game Mode: ${currentMode}`;

    if (currentMode === '2 Players') {
        inputPlayer2.classList.add('show');
    } else {
        inputPlayer2.classList.remove('show');
        inputPlayer2.value = '';
    }
};

const updateDifficultyButton = () => {
    difficultyButton.textContent = `Difficulty: ${difficulties[currentDifficultyIndex]}`;
};

const updateDifficultyAvailability = () => {
    const currentMode = gameModes[currentModeIndex];

    if (currentMode === '2 Players') {
        currentDifficultyIndex = 0;
        updateDifficultyButton();
        difficultyButton.classList.add('locked_option');
    } else {
        difficultyButton.classList.remove('locked_option');
    }
};

const handleModeClick = () => {
    playClickSound();
    currentModeIndex = (currentModeIndex + 1) % gameModes.length;
    updateModeButton();
    updateDifficultyAvailability();
    validateInput();
};

const handleDifficultyClick = () => {
    if (gameModes[currentModeIndex] === '2 Players') return;

    playClickSound();
    currentDifficultyIndex = (currentDifficultyIndex + 1) % difficulties.length;
    updateDifficultyButton();
};

const handleSubmit = (event) => {
    event.preventDefault();

    const player1Name = input.value.trim();
    const player2Name = inputPlayer2.value.trim();
    const currentMode = gameModes[currentModeIndex];

    if (currentMode === '2 Players') {
        if (player1Name.length < 4 || player2Name.length < 4) return;
    } else {
        if (player1Name.length < 4) return;
    }

    playClickSound();

    setTimeout(() => {
        localStorage.setItem('player', player1Name);
        localStorage.setItem('player2', player2Name);
        localStorage.setItem('gameMode', currentMode);
        localStorage.setItem('difficulty', difficulties[currentDifficultyIndex]);

        window.location = 'game.html';
    }, 1000);
};

updateModeButton();
updateDifficultyButton();
updateDifficultyAvailability();

musicToggle.addEventListener('click', toggleMusic);
bgMusic.addEventListener('timeupdate', updateMusicProgress);

musicBar.addEventListener('click', setMusicByClick);

musicBar.addEventListener('mousedown', () => {
    isDragging = true;
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});

document.addEventListener('mousemove', (event) => {
    if (isDragging) {
        setMusicByClick(event);
    }
});

input.addEventListener('input', validateInput);
inputPlayer2.addEventListener('input', validateInput);
modeButton.addEventListener('click', handleModeClick);
difficultyButton.addEventListener('click', handleDifficultyClick);
form.addEventListener('submit', handleSubmit);

window.onload = () => {
    localStorage.removeItem('player');
    localStorage.removeItem('player2');

    input.value = '';
    inputPlayer2.value = '';
    playButton.setAttribute('disabled', '');

    validateInput();
};