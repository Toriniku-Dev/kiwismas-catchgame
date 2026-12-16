
const screenStart = document.getElementById('screenStart');
const game = document.getElementById("game");
const player = document.getElementById("player");
const infoScreen = document.getElementById('infoScreen');

let playerX = window.innerWidth / 2;

let hearts = document.querySelectorAll('.heart');
let lifeCount = 3;

let score = 0;
let scoreOutput = document.getElementById('score');



let bgMusic = new Audio('audio/bgMusic.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.2;



ornamentImgCounter = 0;
let ornamentPreview = document.getElementById('ornamentPreview');

let ornamentColors = ['#ed6b6db8', '#edcc6bb8', '#8c99efb8'];

let switchOrnamentInterval = setInterval(() => {
    ornamentPreview.src = `img/ornaments/${ornamentImgCounter}.png`;
    ornamentPreview.style.filter = `drop-shadow(0 0 10px ${ornamentColors[ornamentImgCounter]})`;

    if(ornamentImgCounter == 2) {
        ornamentImgCounter = 0;
    }
    else {
        ornamentImgCounter++;
    }
}, 2000);


let kiwis = document.querySelectorAll('.kiwi');

function selectCharacter(element, name) {
    for(let i = 0; i < kiwis.length; i++) {
        kiwis[i].style.filter = 'drop-shadow(0 0 10px #1b1b35c5)';
    }
    element.style.filter = 'drop-shadow(0 0 10px #edcc6bb6)';
}


function showInfo() {
    document.getElementById("infoScreen").classList.add("show");
}
function closeInfo() {
    document.getElementById("infoScreen").classList.remove("show");
}




let spawnInterval;

function startGame() {
    screenStart.style.display = 'none';
    game.style.display = 'block';
    spawnInterval = setInterval(spawnItem, 1000);
}


game.addEventListener("touchmove", (event) => {
    // Position der Berührung (des Fingers)
    playerX = event.touches[0].clientX;

    // Mittige Positionerung
    const maxX = game.offsetWidth - player.offsetWidth;
    let x = playerX - player.offsetWidth / 2;

    // Grenzen-Check
    if (x < 0) x = 0;
    if (x > maxX) x = maxX;

    // Aktualisiere Spieler-Position
    player.style.left = x + "px";
});

function spawnItem() {
    const item = document.createElement("div");
    item.classList.add("item");
    item.style.left = Math.random() * (game.offsetWidth - 50) + "px";
    item.style.top = "-50px";
    game.appendChild(item);

    let randomNumber = randomNumberGenerator(100);

    if(randomNumber <= 25) {
        item.dataset.type = 'bad';
        item.style.background = 'url("img/flash.png") center / contain no-repeat';
        item.style.animation = 'shake 0.15s linear infinite';
    }
    else if(randomNumber >= 50) {
       item.dataset.type = 'basic';

       let randomNumber2 = randomNumberGenerator(2);

       item.style.background = `url("img/ornaments/${randomNumber2}.png") center / contain no-repeat`;
    }
    else {
       item.dataset.type = 'good';
       item.style.background = 'url("img/star.png") center / contain no-repeat';
       item.style.animation = 'pulse 1s ease-in-out infinite';
    }

    moveItem(item);
}


function moveItem(item) {
    let y = -50;

    const interval = setInterval(() => {
        y += 5;
        item.style.top = y + "px";

        const itemRect = item.getBoundingClientRect();
        const playerRect = player.getBoundingClientRect();

        if (
            itemRect.left < playerRect.right &&
            itemRect.right > playerRect.left &&
            itemRect.top < playerRect.bottom &&
            itemRect.bottom > playerRect.top
        ) {
            if(item.dataset.type == 'bad') {

                collectAnimation('bad');

                let sound = new Audio('audio/flashCollect.mp3');
                sound.volume = 0.6;
                sound.play();

                if(lifeCount == 0) {
                    clearInterval(spawnInterval);
                    gameOver();
                }
                else {
                    let heart = hearts[lifeCount-1];

                    heart.classList.add('heartLost');

                    setTimeout(() => {
                        heart.src = 'img/heartBroken.png';
                        heart.classList.remove('heartLost');
                        heart.classList.add('heartBroken');

                    }, 250);

                    lifeCount--;
                }
            }
            else if(item.dataset.type == 'good') {
                collectAnimation('good');
                scoreAnimation();
                scoreIconAnimation();

                let sound = new Audio('audio/starCollect.mp3');
                sound.volume = 0.6;
                sound.play();

                score += 3;
            }
            else {
                collectAnimation('basic');
                scoreAnimation();

                let sound = new Audio('audio/ornamentCollect.mp3');
                sound.volume = 0.7;
                sound.play();

                score++;
            }

            item.remove();
            clearInterval(interval);
        }

        scoreOutput.innerHTML = score;

        if (y > game.offsetHeight) {
            item.remove();
            clearInterval(interval);
        }
    }, 20);
}

function collectAnimation(type) {
    player.classList.remove('collectGood', 'collectBasic', 'collectBad');

    void player.offsetWidth;

    if(type == 'good') {
        player.classList.add('collectGood');
    }
    else if(type == 'basic') {
        player.classList.add('collectBasic');
    }
    else {
        player.classList.add('collectBad');
    }
}

function scoreAnimation() {
    scoreOutput.classList.remove('scorePop');

    void scoreOutput.offsetWidth;

    scoreOutput.classList.add('scorePop');
}

const scoreIcon = document.getElementById('scoreIcon');

function scoreIconAnimation() {
    scoreIcon.classList.remove('scoreIconSpin');

    void scoreIcon.offsetWidth;

    scoreIcon.classList.add('scoreIconSpin');
}




function gameOver() {
    
}


let isAudioPlaying = false;

function audioSwitch(element) {
    if(isAudioPlaying) {
        bgMusic.pause();
        isAudioPlaying = false;

        element.style.background = 'url("img/soundOffIcon.png") center / contain no-repeat';
    }
    else {
        bgMusic.play();
        isAudioPlaying = true;

        element.style.background = 'url("img/soundOnIcon.png") center / contain no-repeat';
    }
}

function randomNumberGenerator(n) {
    return Math.floor(Math.random() * (n+1));
}

// alt + enter : problem - lösung anzeigen

// alt + einfuegen : einfuegen

// strg B : man kommt firekt zur methode

// strg + tab wechseln
