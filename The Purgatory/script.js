let questions = [
    ["What is the main danger of the 368th floor of the Backrooms?", "fire", '0'],
    ["In <em>MyHouse.wad<\em>, where can the player find the D20 die?", "pool", '1'],
    ["What is the name of 'victim one' in <em>Mandela Catalogue<\em> Vol. 1?", "mark", '2'],
    ["What disease is portrayed by the <em>Everywhere at the End of Time</em> musical album.", "alzheimer", '3'],
    ["What is the name of the 18th character introduced in <em>Too many cooks<em>?", "smarf", '4'],
    ["What is the name of Beelzebub's third piece of art in <em>Sally Face</em>?", "trapanrot", '5'],
    ["How long did the Hawaiians think they were going to die in 2018?", "38 minutes and 13 seconds", '6'],
    ["What is the Twin's Husband phone number in <em>No, I'm not a Human</em>?", "060-171", '7'],
    ["What skill does Sunny learn after jumping in the lake?", "persist", '8'],
    ["What is the name of the artist that produced the song currently blasting your ears?", "deadcitizen", '9'],
    
    ["What word instantly breaks down Kotoko Utsugi?", "gentle", '10'],
    ["What is the first name of the traumatized orphan photographed by David 'Chim' Seymour after being asked to draw 'home'.", "tereska", '11'],
    ["In <em>Iron Lung<\em>, how many point of interests must the player photograph?", "10", '12'],
    ["What is the name of the actress that plays the witch in the 847th episode of <em>Sesame Street?<\em>", "margaret hamilton", '13']

]

let dialog_lines = [
    "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    "THIS IS HORRIBLE",
    "PLEASE JUST MAKE IT STOP",
    "I can't take it anymore..",
    "COME ON THOSE ARE JUST SILLY QUESTIONS IT'S DEFINITELY NOT THAT HARD TO FIGURE OUT",
    "JUST LOOK THEM UP ONLINE OH MY GOD",
    "IT REALLY ISN'T THAT HARD COME ON",
    "THIS GOTTA BE A JOKE",
    "How much time will it take you to finish this?",
    "sOMEBODY mOre COMPetEnt frEE Me from THIS PURGATORY!!1!1",
    "YOU ARE GENUINLY TERRIBLE AT THIS"
]

const GRID_SLOTS = [
    '1 / 1 / 2 / 2',
    '1 / 2 / 2 / 3',
    '2 / 1 / 3 / 2',
    '2 / 2 / 3 / 3'
];

const ORDERED_SECTIONS = ['pic', 'question', 'answer', 'character'];
const EFFECT_CLASSES = ['floating', 'wavy', 'vibrate'];
const INSANITY_IMAGES = [
    'images/insanity/0.gif',
    'images/insanity/1.gif',
    'images/insanity/2.gif',
    'images/insanity/3.gif',
    'images/insanity/4.gif'
];
const QUESTION_DURATION = 30000;

let counter = 0;
let solved = 9;
let shuffleTimeoutId = null;
let experienceCompleted = false;

let image = document.getElementById("image");
let text = document.getElementById("text");
let dialog = document.getElementById("dialog");
let chibi = document.getElementById("chibi");
let current_question = Math.floor(Math.random() * questions.length);
let enter = document.getElementById('enter');
const pageWrapper = document.getElementById('page');
const layout = document.getElementById('layout');
const bottomFloats = Array.from(document.querySelectorAll('.bottom-float'));
const audio = document.getElementById('music');

enter.addEventListener('click', handleEnterClick);

function handleEnterClick() {
    audio.play();
    if (!pageWrapper) {
        startExperienceImmediately();
        return;
    }
    enter.removeEventListener('click', handleEnterClick);
    pageWrapper.style.transition = 'opacity 1s ease';
    pageWrapper.style.opacity = '1';
    requestAnimationFrame(() => {
        pageWrapper.style.opacity = '0';
    });
    setTimeout(() => {
        pageWrapper.style.display = 'none';
        startExperience();
    }, 1000);
}

function startExperienceImmediately() {
    startExperience();
}

function startExperience() {
    removeAllHiddenClasses();
    if (layout) {
        layout.style.opacity = '0';
        layout.style.transition = 'opacity 1s ease';
    }
    bottomFloats.forEach(div => {
        div.style.opacity = '0';
        div.style.transition = 'opacity 1s ease';
    });

    setTimeout(() => {
        if (layout) {
            layout.style.opacity = '1';
        }
        bottomFloats.forEach(div => {
            div.style.opacity = '1';
        });
    }, 50);

    shuffleAllSections();
    startShuffleTimer();

    const input = document.getElementById('user-input');
    const button = document.getElementById('submit-button');

    if (!input || !button) {
        return;
    }

    button.addEventListener('click', () => {
        handleAnswerSubmission(input.value);
        input.value = '';
    });
}

function removeAllHiddenClasses() {
    document.querySelectorAll('.hidden').forEach(element => {
        element.classList.remove('hidden');
    });
}

function shuffleAllSections(showOverlay = true) {
    if (showOverlay) {
        showInsanityOverlay();
    }
    randomizeLayout();
    randomizeNestedOrder('answer');
    randomizeNestedOrder('character');
    clearUserInput();
}

function randomizeLayout() {
    if (!questions.length) {
        text.innerHTML = 'All questions answered.';
        image.src = 'images/placeholder.jpg';
        stopShuffleTimer();
        return;
    }
    current_question = Math.floor(Math.random() * questions.length);
    
    text.innerHTML = questions[current_question][0];
    image.src = "images/pictures/" + questions[current_question][2] +".jpg";
    chibi.src = "images/chibis/" + (Math.floor(Math.random() * 5) + 1) + ".jpg";

    counter += 1;

    if (counter <2)
        dialog.innerHTML = "Oh please not this again..";
    else if (counter < 3)
        dialog.innerHTML = "what were we talking about again?";
    else
        dialog.innerHTML = dialog_lines[Math.floor(Math.random() * dialog_lines.length)]
    
    
    const shuffledSlots = shuffleArray([...GRID_SLOTS]);
    ORDERED_SECTIONS.forEach((id, index) => {
        const element = document.getElementById(id);
        if (element) {
            element.style.gridArea = shuffledSlots[index % shuffledSlots.length];
            applyRandomTransform(element);
            applyRandomRotation(element);
            if (counter > 5) {
                applyRandomEffects(element);
            }
        }
    });
}

function randomizeNestedOrder(parentId) {
    const parent = document.getElementById(parentId);
    if (!parent) {
        return;
    }

    const children = Array.from(parent.children);
    if (children.length < 2) {
        return;
    }

    const shuffledChildren = shuffleArray([...children]);
    const fragment = document.createDocumentFragment();
    shuffledChildren.forEach(child => fragment.appendChild(child));
    parent.appendChild(fragment);
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function applyRandomTransform(element) {
    const xOffset = Math.random() * 10 - 6;
    const yOffset = Math.random() * 6 - 3;
    element.style.transform = `translate(${xOffset}vw, ${yOffset}vw)`;
}

function applyRandomRotation(element) {
    if (counter > 15 && Math.random() < 0.5) {
        const rotation = Math.random() * 90 - 45;
        element.style.rotate = `${rotation}deg`;
    } else {
        element.style.rotate = '';
    }
}

function applyRandomEffects(element) {
    const probability = getEffectProbability();
    EFFECT_CLASSES.forEach(effect => {
        element.classList.remove(effect);
        if (Math.random() < probability) {
            element.classList.add(effect);
        }
    });
}

function getEffectProbability() {
    if (counter > 15) {
        return 0.5;
    }
    if (counter > 5) {
        return 0.25;
    }
    return 0.5;
}

function showInsanityOverlay() {
    if (!INSANITY_IMAGES.length) {
        return;
    }
    const overlay = getInsanityOverlayElement();
    const image = INSANITY_IMAGES[Math.floor(Math.random() * INSANITY_IMAGES.length)];
    overlay.style.backgroundImage = `url('${image}')`;
    overlay.style.opacity = '1';
    overlay.style.display = 'block';

    setTimeout(() => {
        overlay.style.opacity = '0';
        setTimeout(() => {
            overlay.style.display = 'none';
        }, 200);
    }, 500);
}

function getInsanityOverlayElement() {
    let overlay = document.getElementById('insanity-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'insanity-overlay';
        Object.assign(overlay.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100vw',
            height: '100vh',
            zIndex: '9999',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            opacity: '0',
            transition: 'opacity 200ms ease',
            pointerEvents: 'none'
        });
        document.body.appendChild(overlay);
    }
    return overlay;
}

function clearUserInput() {
    const input = document.getElementById('user-input');
    if (input) {
        input.value = '';
    }
}

function handleAnswerSubmission(rawInput) {
    const value = rawInput.trim();
    if (!value || !questions.length) {
        return;
    }

    const userAnswer = normalizeAnswer(value);
    const correctAnswer = normalizeAnswer(questions[current_question][1]);

    if (userAnswer === correctAnswer) {
        let shape = document.getElementById("shape"+solved);
        shape.style.opacity = "1";
        shape.classList.add("vibrate");
        solved += 1;
        questions.splice(current_question, 1);
        if (solved >= 10) {
            completeExperience();
            return;
        }
        shuffleAllSections(true);
        startShuffleTimer();
    }
}

function normalizeAnswer(text) {
    return text
        .toLowerCase()
        .replace(/\b(in|the|and)\b/g, '')
        .replace(/\s+/g, '');
}

function startShuffleTimer() {
    stopShuffleTimer();
    shuffleTimeoutId = setTimeout(function triggerShuffle() {
        shuffleAllSections();
        startShuffleTimer();
    }, QUESTION_DURATION);
}

function stopShuffleTimer() {
    if (shuffleTimeoutId !== null) {
        clearTimeout(shuffleTimeoutId);
        shuffleTimeoutId = null;
    }
}

function completeExperience() {
    if (experienceCompleted) {
        return;
    }
    experienceCompleted = true;
    stopShuffleTimer();
    fadeOutAudio();
    const elementsToRemove = [layout, ...bottomFloats].filter(Boolean);
    elementsToRemove.forEach(element => {
        element.style.transition = 'opacity 1s ease';
        element.style.opacity = '0';
    });

    document.body.style.transition = 'background-color 1s ease';
    document.body.style.backgroundColor = 'black';

    setTimeout(() => {
        elementsToRemove.forEach(element => {
            element.remove();
        });
        createFinishedDiv();
    }, 1500);
}

function fadeOutAudio() {
    if (!audio) {
        return;
    }
    const fadeInterval = setInterval(() => {
        if (audio.volume > 0.05) {
            audio.volume = Math.max(0, audio.volume - 0.05);
        } else {
            audio.pause();
            audio.currentTime = 0;
            clearInterval(fadeInterval);
        }
    }, 100);
}

function createFinishedDiv() {
    if (document.getElementById('finished')) {
        return;
    }
    let omori = document.createElement('audio');
    omori.loop = true;
    omori.src = "images/omori.mp3";
    omori.play();
    const finished = document.createElement('div');
    const tree = document.createElement('img');
    const thanks = document.createElement('p');
    thanks.innerHTML = "Thank you for freeing me from this purgatory.<br>My soul may finally rest in peace now.<br>Here, you deserved this flag.<br>[flag]";
    thanks.id = "thanks";
    tree.src = "images/tree.png";
    tree.id = "tree";
    finished.id = 'finished';
    document.getElementsByTagName("body")[0].style.backgroundColor = "white";
    Object.assign(finished.style, {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        color: '#fff',
        fontFamily: 'simbio, sans-serif',
        fontSize: '3rem',
        textAlign: 'center'
    });
    finished.appendChild(tree);
    finished.appendChild(thanks);
    document.body.appendChild(finished);
}
