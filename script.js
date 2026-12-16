
const screenStart = document.getElementById('screenStart');
const screenGameOver = document.getElementById('screenGameOver');
const game = document.getElementById("game");
const player = document.getElementById("player");
const infoScreen = document.getElementById('infoScreen');

let playerX = window.innerWidth / 2;

let hearts = document.querySelectorAll('.heart');
let lifeCount = 3;

let score = 0;
let scoreOutput = document.getElementById('score');

let kiwiCostume = '';

let bgMusic = new Audio('audio/bgMusic.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.2;

const lastChance = document.getElementById('lastChance');
let lastChanceShown = false;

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

    let audio = new Audio('audio/ornamentCollect.mp3');
    audio.volume = 0.7;
    audio.play();

    for(let i = 0; i < kiwis.length; i++) {
        kiwis[i].style.filter = 'drop-shadow(0 0 10px #1b1b35c5)';
    }
    element.style.filter = 'drop-shadow(0 0 10px #edcc6bb6)';

    kiwiCostume = name;
    player.style.backgroundImage = `url(img/${kiwiCostume}.png)`;
}


function showInfo() {
    document.getElementById("infoScreen").classList.add("show");
}
function closeInfo() {
    document.getElementById("infoScreen").classList.remove("show");
}




let spawnInterval;

function startGame() {
    if(kiwiCostume != '') {

        let sound = new Audio('audio/starCollect.mp3');
        sound.volume = 0.7;
        sound.play();

        if(isAudioPlaying) {
            document.getElementById('audioDiv').style.backgroundImage = 'url(img/soundOnIcon.png)';
        }

        clearInterval(switchOrnamentInterval);

        score.innerHTML  = '0';
        score = 0;
        lifeCount = 3;
        
        for(let i = 0; i < hearts.length; i++) {
            hearts[i].src = 'img/heartWhole.png';
            hearts[i].classList.remove('heartLost', 'heartBroken');
        }

        screenStart.style.display = 'none';
        game.style.display = 'block';
        screenGameOver.style.visibility = 'hidden';

        lastChanceShown = false;
        lastChance.classList.remove('showLastChance');
        
        spawnInterval = setInterval(spawnItem, 1000);
    }
    else {
        let sound = new Audio('audio/flashCollect.mp3');
        sound.volume = 0.7;
        sound.play();

        let kiwis = document.querySelectorAll('.kiwi');
        for(let i = 0; i < kiwis.length; i++) {
            kiwis[i].classList.remove('jump');
            void kiwis[i].offsetHeight;
            kiwis[i].classList.add('jump');
        }
    }
}

function showLastChance() {
    if(!lastChanceShown) {
        lastChanceShown = true;

        lastChance.classList.remove('showLastChance');
        void lastChance.offsetWidth;
        lastChance.classList.add('showLastChance');
    }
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

    if(randomNumber <= 5) {
        item.dataset.type = 'booster';
        item.style.background = 'url("img/snowKiwi.png") center / contain no-repeat';
        item.style.filter = 'drop-shadow(0 0 10px #ffffffb8)';
        item.style.animation = 'rotate 0.15s linear infinite';
    }
    else if(randomNumber <= 29) {
        item.dataset.type = 'bad';
        item.style.background = 'url("img/flash.png") center / contain no-repeat';
        item.style.filter = 'drop-shadow(0 0 10px #6bededb8)';
        item.style.animation = 'shake 0.15s linear infinite';
    }
    else if(randomNumber >= 55) {
       item.dataset.type = 'basic';

       let randomNumber2 = randomNumberGenerator(2);

       item.style.background = `url("img/ornaments/${randomNumber2}.png") center / contain no-repeat`;
    }
    else {
       item.dataset.type = 'good';
       item.style.background = 'url("img/star.png") center / contain no-repeat';
       item.style.filter = 'drop-shadow(0 0 10px #edcc6bb8)';
       item.style.animation = 'pulse 1s ease-in-out infinite';
    }

    moveItem(item);
}

let multiplyer = 1;
let haxi = document.getElementById('haxi');

function moveItem(item) {

    let y = -50;
    let speed;

    const interval = setInterval(() => {
        if(score <= 30) {
            speed = 5;
        }
        else if(score <= 50) {
            speed = 8;
        }
        else if(score <= 70) {
            speed = 11;
        }
        else {
            speed = 13.5;
        }

        y += speed;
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
                    haxi.innerHTML = 'GAME OVER';
                    clearInterval(spawnInterval);
                    gameOver();
                }
                else {
                    if(lifeCount == 1) {
                        showLastChance();
                    }

                    let heart = hearts[lifeCount-1];

                    heart.classList.remove('heartLost');
                    void heart.offsetHeight;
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

                score += 3 * multiplyer;
            }
            else if(item.dataset.type == 'booster') {
                boostPoints();
            }
            else {
                collectAnimation('basic');
                scoreAnimation();

                let sound = new Audio('audio/ornamentCollect.mp3');
                sound.volume = 0.7;
                sound.play();

                score += multiplyer;
            }

            item.remove();
            clearInterval(interval);
        }

        if(score >= 100) { //WIN CONDITION ABER NOCH NICHT OPTIMAL
            clearInterval(spawnInterval);
            gameOver();
            haxi.innerHTML = 'VICTORY!';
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

let doublePoints = document.getElementById('doublePoints');

function boostPoints() {
    multiplyer *= 2;
    doublePoints.innerHTML = `${multiplyer}x`;
    doublePoints.style.visibility = 'visible';

    doublePoints.classList.remove('scorePop', 'scoreDrop');
    void doublePoints.offsetHeight;
    doublePoints.classList.add('scorePop');

    setTimeout(() => {
        multiplyer /= 2;
        doublePoints.innerHTML = `${multiplyer}x`;

        doublePoints.classList.remove('scoreDrop', 'scorePop');
        void doublePoints.offsetHeight;
        doublePoints.classList.add('scoreDrop');

        if(multiplyer == 1) {
            doublePoints.style.visibility = 'hidden';
        }
    }, 5000);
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


let finalScore = document.getElementById('finalScore');

function gameOver() {
    finalScore.innerHTML = `Score: <span id="highlight2">${score}</span>`;
    screenGameOver.style.visibility = 'visible';
}


let isAudioPlaying = false; // BACKGROUND MUSIC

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