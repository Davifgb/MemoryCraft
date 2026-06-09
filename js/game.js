// Interface onde vai aparecer as cartas
const grid = document.querySelector('.grid');

// nome dos jogadores
const player1Name = document.querySelector('.player1_name');
const player2Name = document.querySelector('.player2_name');

// Tempo e jogo
const timer = document.querySelector('.timer');

// Tentativas de acertas as cartas iguais
const attemptsPlayer1 = document.querySelector('.attempts_player1');
const attemptsPlayer2 = document.querySelector('.attempts_player2');

// Containers com informacões dos jogadores
const player1Box = document.querySelector('.player1_box');
const player2Box = document.querySelector('.player2_box');

// Sons do Jogo
const damageSound = document.querySelector('#damage_sound');
const matchSound = document.querySelector('#match_sound');

// Controles dos sons do jogo
const damageToggle = document.querySelector('#damage_toggle');
const matchToggle = document.querySelector('#match_toggle');

// Música do jogo
const bgMusic = document.querySelector('#bg_music');
const musicToggle = document.querySelector('#music_toggle');
const musicProgress = document.querySelector('#music_progress');
const musicBar = document.querySelector('.music_bar');

// Tela de vitória
const victoryScreen = document.querySelector('#victory_screen');

// Informações  da tela e vitória do modo 1 jogador
const victoryPlayer = document.querySelector('#victory_player');
const victoryTime = document.querySelector('#victory_time');
const victoryAttempts = document.querySelector('#victory_attempts');

// Botão para jogar novamente
const playAgainButton = document.querySelector('#play_again_button');

// Botão para voltar a página de login
const backToLoginButton = document.querySelector('#back_to_login_button');

// Som de vitória do jogo
const victorySound = document.querySelector('#victory_sound');

// Informações da tela de vitória do modo 2 jogadores
const victoryResultLine = document.querySelector('#victory_result_line');
const victoryAttemptsLine = document.querySelector('#victory_attempts_line');
const victoryPlayer1Line = document.querySelector('#victory_player1_line');
const victoryPlayer2Line = document.querySelector('#victory_player2_line');
const victoryPlayer1Attempts = document.querySelector('#victory_player1_attempts');
const victoryPlayer2Attempts = document.querySelector('#victory_player2_attempts');

// Tentativas do modo "hard"
const attemptsLabelPlayer1 = document.querySelector('.attempts_label_player1');

// Barra de vida do modo "hard"
const healthBarPlayer1 = document.querySelector('.health_bar_player1');
const health1 = document.querySelector('#health1');
const health2 = document.querySelector('#health2');
const health3 = document.querySelector('#health3');
const health4 = document.querySelector('#health4');
const health5 = document.querySelector('#health5');
const health6 = document.querySelector('#health6');
const health7 = document.querySelector('#health7');
const health8 = document.querySelector('#health8');

// Tela de derrota do modo "hard"
const deathScreen = document.querySelector('#death_screen');

// Informações da tela de derrota do modo "hard"
const deathPlayerName = document.querySelector('#death_player_name');
const deathErrors = document.querySelector('#death_errors');
const deathTime = document.querySelector('#death_time');
const respawnButton = document.querySelector('#respawn_button');
const deathBackButton = document.querySelector('#death_back_button');

// Controle de barra de música
let isDragging = false;

// Cartas selecionadas 
let firstCard = '';
let secondCard = '';

// Controle de interação
let lockBoard = false;

// Jogador atual
let currentPlayer = 1;

// Tentativas
let attemptsCountPlayer1 = 0;
let attemptsCountPlayer2 = 0;
let attemptsCount = 0;

// Sistema de vidas do modo "hard"
const maxLives = 16;
let currentLives = 16;

// Configurações da pagína de login
const gameMode = localStorage.getItem('gameMode') || '1 Player';
const gameDifficulty = localStorage.getItem('difficulty') || 'Normal';

// Cartas da dificuldade normal do jogo
const normalCharacters = [
    'Alex',
    'Chicken',
    'Cow',
    'Creeper',
    'Enderman',
    'Sheep',
    'Skeleton',
    'Steve',
    'Wolf',
    'Zombie',
];


// Cartas da dificuldade "hard" do jogo
const hardCharacters = [
    'Alex',
    'Chicken',
    'Chicken_Jockey',
    'Cow',
    'Creeper',
    'Enderman',
    'Pig',
    'Sheep',
    'Skeleton',
    'Slime',
    'Spider',
    'Steve',
    'Villager',
    'Wolf',
    'Zombie',
];

// Fundo das cartas do jogo
const cardBackgrounds = {
    Alex: '#77ea83',
    Chicken: '#f3f3f3',
    Chicken_Jockey: '#a8c66c',
    Cow: '#8b5a2b',
    Creeper: '#5aa832',
    Enderman: '#2d1b3d',
    Pig: '#f4a6b8',
    Sheep: '#ffffff',
    Skeleton: '#d9d9d9',
    Slime: '#7ed957',
    Spider: '#3a3a3a',
    Steve: '#4a86e8',
    Villager: '#c49a6c',
    Wolf: '#9e9e9e',
    Zombie: '#6aa84f',
};

// Posição das imagens das cartas
const cardPositions = {
    Enderman: 'center bottom',
    Creeper: 'center center',
    Skeleton: 'center bottom',
    Steve: 'center bottom',
    Alex: 'center bottom',
    Zombie: 'center bottom',
    Chicken: 'center center',
    Sheep: 'center center',
    Cow: 'center center',
    Wolf: 'center center',
    Pig: 'center center',
    Spider: 'center center',
    Slime: 'center center',
    Villager: 'center bottom',
    Chicken_Jockey: 'center center'
};

// Tamanho da imagem das cartas
const cardSizes = {
    Alex: '60% auto',
    Chicken: '80% auto',
    Cow: '85% auto',
    Creeper: '65% auto',
    Enderman: '145% auto',
    Skeleton: '70% auto',
    Steve: '60% auto',
    Sheep: '85% auto',
    Wolf: '90% auto',
    Zombie: '75% auto',
    Pig: '80% auto',
    Spider: '90% auto',
    Slime: '75% auto',
    Villager: '65% auto',
    Chicken_Jockey: '70% auto'
};

// cria elemento html com classe
const createElement = (tag, className) => {
    const element = document.createElement(tag);
    element.className = className;
    return element;
}

// Alterna o modo da música(tocando ou pausado)
const toggleMusic = () => {
    if (bgMusic.paused) {
        bgMusic.play();
    } else {
        bgMusic.pause();
    }
};

// Mostra a duração atual da barra da música
const updateMusicProgress = () => {
    if (!bgMusic.duration) return;

    const progress = (bgMusic.currentTime / bgMusic.duration) * 100;
    musicProgress.style.width = `${progress}%`;
};

// Atualiza a barra de música
const setMusicByClick = (event) => {
    if (!bgMusic.duration) return;

    const rect = musicBar.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const width = rect.width;

    const percentage = clickX / width;

    bgMusic.currentTime = percentage * bgMusic.duration;
};

// Toca o som de dano ao errar as cartas
const playDamageSound = () => {
    if (!damageToggle || !damageToggle.checked) return;

    const sound = damageSound.cloneNode(true);
    sound.volume = 1;
    sound.play();
};

// Toca o som de acerto ao acertar as cartas
const playMatchSound = () => {
    if (!matchToggle || !matchToggle.checked) return;

    const sound = matchSound.cloneNode(true);
    sound.volume = 1;
    sound.play();
};

// Atualiza as informações de tentativa conforme o modo de jogo
const updateAttempts = () => {
    if (gameMode === '2 Players') {
        attemptsPlayer1.textContent = attemptsCountPlayer1;
        attemptsPlayer2.textContent = attemptsCountPlayer2;
    } else {
        attemptsPlayer1.textContent = attemptsCount;
        attemptsPlayer2.textContent = '-';
    }
};

// Cria barra de vida se for selecionado modo "hard"
const updateHealthBar = () => {
    if (gameDifficulty !== 'Hard' || gameMode === '2 Players') return;

    const hearts = [health1, health2, health3, health4, health5, health6, health7, health8];
    let remainingLives = currentLives;

    hearts.forEach((heart) => {
        if (remainingLives >= 2) {
            heart.src = '../img/Health.png';
        } else if (remainingLives === 1) {
            heart.src = '../img/Half_Health.png';
        } else {
            heart.src = '../img/Empty_Health.png';
        }

        remainingLives -= 2;
        if (remainingLives < 0) remainingLives = 0;
    });
};

// Atualiza o turno do jogador ou jogadores dependendo do modo de jogo
const updateTurnIndicator = () => {
    if (gameMode !== '2 Players') {
        player1Box.classList.add('active_turn');
        player2Box.classList.remove('active_turn');
        return;
    }

    if (currentPlayer === 1) {
        player1Box.classList.add('active_turn');
        player2Box.classList.remove('active_turn');
    } else {
        player1Box.classList.remove('active_turn');
        player2Box.classList.add('active_turn');
    }
};

// Mostra tela de vitória de acordo com o modo de jogo
const showVictoryScreen = () => {
    victoryTime.textContent = timer.textContent;

    if (gameMode === '2 Players') {
        const savedPlayer1 = localStorage.getItem('player') || 'Player 1';
        const savedPlayer2 = localStorage.getItem('player2') || 'Player 2';

        victoryAttemptsLine.classList.add('hidden_stat');
        victoryPlayer1Line.classList.remove('hidden_stat');
        victoryPlayer2Line.classList.remove('hidden_stat');

        victoryPlayer1Attempts.textContent = `${savedPlayer1} - ${attemptsCountPlayer1} tentativas`;
        victoryPlayer2Attempts.textContent = `${savedPlayer2} - ${attemptsCountPlayer2} tentativas`;

        if (attemptsCountPlayer1 < attemptsCountPlayer2) {
            victoryPlayer.textContent = `${savedPlayer1} venceu!`;
        } else if (attemptsCountPlayer2 < attemptsCountPlayer1) {
            victoryPlayer.textContent = `${savedPlayer2} venceu!`;
        } else {
            victoryPlayer.textContent = 'Empate!';
        }
    } else {
        const savedPlayer1 = localStorage.getItem('player') || 'Player 1';

        victoryAttemptsLine.classList.remove('hidden_stat');
        victoryPlayer1Line.classList.add('hidden_stat');
        victoryPlayer2Line.classList.add('hidden_stat');

        victoryPlayer.textContent = savedPlayer1;
        victoryAttempts.textContent = attemptsCount;
    }

    victoryScreen.classList.remove('hidden');

    if (victorySound) {
        const sound = victorySound.cloneNode(true);
        sound.volume = 1;
        sound.play();
    }
};

// Mostra a tela de morte do modo "hard"
const showDeathScreen = () => {
    clearInterval(this.loop);

    const savedPlayer1 = localStorage.getItem('player') || 'Player 1';

    deathPlayerName.textContent = savedPlayer1;
    deathErrors.textContent = attemptsCount;
    deathTime.textContent = timer.textContent;

    deathScreen.classList.remove('hidden');
};

// Verifica se o jogo acabou
const checkEndGame = () => {
    const disabledCards = document.querySelectorAll('.disabled-card');
    const selectedCharacters = gameDifficulty === 'Hard' ? hardCharacters : normalCharacters;
    const totalCards = selectedCharacters.length * 2;

    if (disabledCards.length === totalCards) {
        clearInterval(this.loop);
        showVictoryScreen();
    }
}


// Verifica se  as cartas são iguais ou não de acordo com modo e dificuldade do jogo
const checkCards = () => {
    const firstCharacter = firstCard.getAttribute('data-character');
    const secondCharacter = secondCard.getAttribute('data-character');

    if (firstCharacter === secondCharacter) {
        firstCard.firstChild.classList.add('disabled-card');
        secondCard.firstChild.classList.add('disabled-card');

        playMatchSound();

        firstCard = '';
        secondCard = '';
        lockBoard = false;

        checkEndGame();
    } else {

        if (gameMode === '2 Players') {
            if (currentPlayer === 1) {
                attemptsCountPlayer1 += 1;
                currentPlayer = 2;
            } else {
                attemptsCountPlayer2 += 1;
                currentPlayer = 1;
            }
        } else {
            attemptsCount += 1;

            if (gameDifficulty === 'Hard') {
                currentLives -= 1;
                updateHealthBar();

                if (currentLives <= 0) {
                    playDamageSound();

                    setTimeout(() => {
                        showDeathScreen();
                    }, 300);

                    return;
                }
            }
        }

        updateAttempts();
        updateTurnIndicator();
        playDamageSound();

        setTimeout(() => {
            firstCard.classList.remove('reveal-card');
            secondCard.classList.remove('reveal-card');

            firstCard = '';
            secondCard = '';
            lockBoard = false;
        }, 500);
    }
}

// Mostra qual personagem está na carta selecionada
const revealCard = ({ currentTarget }) => {
    if (lockBoard) return;

    if (currentTarget.classList.contains('reveal-card')) {
        return;
    }

    if (firstCard === '') {
        currentTarget.classList.add('reveal-card');
        firstCard = currentTarget;
        return;
    }

    if (secondCard === '') {
        currentTarget.classList.add('reveal-card');
        secondCard = currentTarget;
        lockBoard = true;

        checkCards();
    }
};

// Cria uma carta
const createCard = (character) => {
    const card = createElement('div', 'card');
    const front = createElement('div', 'face front');
    const back = createElement('div', 'face back');

    front.style.backgroundImage = `url('../img/${character}.png')`;
    front.style.backgroundColor = cardBackgrounds[character];
    front.style.backgroundPosition = cardPositions[character];
    front.style.backgroundSize = cardSizes[character];

    card.appendChild(front);
    card.appendChild(back);

    card.addEventListener('click', revealCard);
    card.setAttribute('data-character', character);

    return card;
}

// Carrega as configurações das cartas de acordo com a dificuldade do jogo
const loadGame = () => {
    const selectedCharacters = gameDifficulty === 'Hard' ? hardCharacters : normalCharacters;
    const duplicateCharacters = [...selectedCharacters, ...selectedCharacters];

    const shuffledArray = duplicateCharacters.sort(() => Math.random() - 0.5);

    shuffledArray.forEach((character) => {
        const card = createCard(character);
        grid.appendChild(card);
    });
}

// Conta o tempo do jogo
const startTimer = () => {

    this.loop = setInterval(() => {
        const currentTime = +timer.innerHTML;
        timer.innerHTML = currentTime + 1;
    }, 1000);
}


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

// Carrega as informações do jogo
window.onload = () => {

    // Carrega os nomes dos jogadores
    const savedPlayer1 = localStorage.getItem('player') || 'Player 1';
    const savedPlayer2 = localStorage.getItem('player2') || 'Player 2';

    player1Name.textContent = savedPlayer1;

    // Configura o modo de jogo
    if (gameMode === '2 Players') {
        player2Name.textContent = savedPlayer2;
        player2Box.classList.remove('disabled_player_box');
    } else {
        player2Name.textContent = '---';
        player2Box.classList.add('disabled_player_box');
    }

    // Configura a difiucldade do jogo
    if (gameDifficulty === 'Hard' && gameMode !== '2 Players') {
        attemptsLabelPlayer1.classList.add('hidden_stat');
        healthBarPlayer1.classList.remove('hidden_stat');
        currentLives = maxLives;
        updateHealthBar();
    } else {
        attemptsLabelPlayer1.classList.remove('hidden_stat');
        healthBarPlayer1.classList.add('hidden_stat');
        currentLives = maxLives;
    }

    // Inicia o jogo
    updateAttempts();
    updateTurnIndicator();
    startTimer();
    loadGame();
}

if (damageToggle) {
    damageToggle.addEventListener('change', () => {
        const label = document.querySelector('.sound_toggle_label');
        label.lastChild.textContent = damageToggle.checked ? ' Damage Sound: ON' : ' Damage Sound: OFF';
    });
}

if (matchToggle) {
    matchToggle.addEventListener('change', () => {
        const label = matchToggle.parentElement;
        label.lastChild.textContent = matchToggle.checked ? ' Match Sound: ON' : ' Match Sound: OFF';
    });
}

playAgainButton.addEventListener('click', () => {
    window.location.reload();
});

backToLoginButton.addEventListener('click', () => {
    localStorage.removeItem('player');
    localStorage.removeItem('player2');
    window.location.href = 'index.html';
});

respawnButton.addEventListener('click', () => {
    window.location.reload();
});

deathBackButton.addEventListener('click', () => {
    localStorage.removeItem('player');
    localStorage.removeItem('player2');
    window.location.href = 'index.html';
});

