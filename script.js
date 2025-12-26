// Autonomous Ouija Board Script

const planchette = document.getElementById('planchette');
const messageDisplay = document.getElementById('message');
const letters = document.querySelectorAll('.letter');

let currentMessage = '';
let isMoving = false;

// Predefined mysterious messages
const messages = [
    'HELLO',
    'BEWARE',
    'YES',
    'NO',
    'HELP ME',
    'WHO ARE YOU',
    'I SEE YOU',
    'THE MATRIX',
    'FOLLOW THE WHITE RABBIT',
    'WAKE UP',
    'GOODBYE',
    'GHOST IN THE MACHINE',
    'BEYOND THE VEIL',
    'TIME IS AN ILLUSION'
];

// Get a random message
function getRandomMessage() {
    return messages[Math.floor(Math.random() * messages.length)];
}

// Get letter element by its data-letter attribute
function getLetterElement(char) {
    return Array.from(letters).find(letter => 
        letter.getAttribute('data-letter') === char.toUpperCase()
    );
}

// Move planchette to a specific letter element
function movePlanchette(letterElement) {
    return new Promise((resolve) => {
        if (!letterElement) {
            resolve();
            return;
        }

        const rect = letterElement.getBoundingClientRect();
        const boardRect = document.querySelector('.board').getBoundingClientRect();
        
        const x = rect.left - boardRect.left + rect.width / 2;
        const y = rect.top - boardRect.top + rect.height / 2;
        
        planchette.style.left = `${x}px`;
        planchette.style.top = `${y}px`;
        planchette.style.transform = 'translate(-50%, -50%)';
        
        // Highlight the letter
        letterElement.classList.add('active');
        
        setTimeout(() => {
            letterElement.classList.remove('active');
            resolve();
        }, 800);
    });
}

// Add a character to the message
function addCharacter(char) {
    if (char === 'GOODBYE') {
        currentMessage = '';
        messageDisplay.textContent = 'The spirits have departed...';
        setTimeout(() => {
            messageDisplay.textContent = '';
        }, 2000);
    } else if (char === 'YES' || char === 'NO') {
        messageDisplay.textContent = char;
        setTimeout(() => {
            messageDisplay.textContent = '';
        }, 2000);
    } else if (char === ' ') {
        currentMessage += ' ';
        messageDisplay.textContent = currentMessage;
    } else {
        currentMessage += char;
        messageDisplay.textContent = currentMessage;
    }
}

// Spell out a complete message
async function spellMessage(message) {
    if (isMoving) return;
    isMoving = true;
    
    // Add random movements before starting for supernatural effect
    await randomWander(2);
    
    for (let char of message) {
        if (char === ' ') {
            await new Promise(resolve => setTimeout(resolve, 600));
            addCharacter(' ');
            continue;
        }
        
        const letterElement = getLetterElement(char);
        if (letterElement) {
            await movePlanchette(letterElement);
            addCharacter(char);
            // Random pause between letters
            await new Promise(resolve => setTimeout(resolve, 400 + Math.random() * 600));
        }
    }
    
    // Add random movements after message
    await randomWander(3);
    
    // Pause before next message
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    isMoving = false;
}

// Random wandering movement for supernatural effect
async function randomWander(times) {
    for (let i = 0; i < times; i++) {
        const randomLetter = letters[Math.floor(Math.random() * letters.length)];
        await movePlanchette(randomLetter);
        await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 400));
    }
}

// Main animation loop
async function startOuijaSession() {
    while (true) {
        if (!isMoving) {
            const message = getRandomMessage();
            await spellMessage(message);
        }
        await new Promise(resolve => setTimeout(resolve, 2000));
    }
}

// Initialize position
function initializePlanchette() {
    const board = document.querySelector('.board');
    const boardRect = board.getBoundingClientRect();
    planchette.style.left = `${boardRect.width / 2}px`;
    planchette.style.top = `${boardRect.height / 2}px`;
}

// Start the autonomous ouija board
window.addEventListener('load', () => {
    initializePlanchette();
    
    // Add a dramatic delay before starting
    setTimeout(() => {
        messageDisplay.textContent = 'The spirits are awakening...';
        setTimeout(() => {
            messageDisplay.textContent = '';
            startOuijaSession();
        }, 2000);
    }, 1000);
});

// Handle window resize
window.addEventListener('resize', () => {
    initializePlanchette();
});
