// Main JavaScript for Valentine's Day App

// DOM Elements
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const floatingHeartsContainer = document.getElementById('floatingHeartsContainer');
const heartMeterFill = document.getElementById('heartMeterFill');
const heartPercentage = document.getElementById('heartPercentage');
const loveModal = document.getElementById('loveModal');

// State Variables
let noClickCount = 0;
let heartsClicked = 0;
const totalHearts = 6;
let noButtonDisappeared = false;

// No Button Text Progression
const noButtonTexts = [
    'No',
    'Are you sure?',
    'Really?',
    'Please reconsider?',
    'But why not?'
];

// Initialize the app
function init() {
    setupEventListeners();
    createFloatingHearts();
}

// Setup Event Listeners
function setupEventListeners() {
    noBtn.addEventListener('click', handleNoClick);
    yesBtn.addEventListener('click', handleYesClick);
    loveModal.addEventListener('click', closeLoveModal);
}

// Handle No Button Click
function handleNoClick() {
    noClickCount++;

    if (noClickCount < noButtonTexts.length) {
        // Change button text
        noBtn.textContent = noButtonTexts[noClickCount];
    } else {
        // Disappear after 5th click
        noBtn.classList.add('fade-out');
        setTimeout(() => {
            noBtn.classList.add('hidden');
            noButtonDisappeared = true;
            updateYesButtonText();
        }, 500);
    }
}

// Update Yes Button Text
function updateYesButtonText() {
    if (noButtonDisappeared) {
        yesBtn.textContent = 'Oh well, you have no choice now';
    }
}

// Handle Yes Button Click
function handleYesClick() {
    // Trigger confetti
    if (typeof createConfetti === 'function') {
        createConfetti();
    }

    // Wait for confetti animation then redirect
    setTimeout(() => {
        window.location.href = 'memories.html';
    }, 2500);
}

// Create Floating Hearts
function createFloatingHearts() {
    for (let i = 0; i < totalHearts; i++) {
        createSingleHeart();
    }
}

// Create a Single Floating Heart
function createSingleHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.textContent = '❤️';

    // Get safe positioning that avoids center area
    const position = getSafeHeartPosition();
    heart.style.left = position.x + 'px';
    heart.style.top = position.y + 'px';

    // Random animation delay and duration
    const randomDelay = Math.random() * 2;
    const randomDuration = 3 + Math.random() * 2;
    heart.style.animationDelay = randomDelay + 's';
    heart.style.animationDuration = randomDuration + 's';

    // Add click event
    heart.addEventListener('click', () => handleHeartClick(heart));

    floatingHeartsContainer.appendChild(heart);
}

// Get Safe Position for Heart (avoid center content area)
function getSafeHeartPosition() {
    const heartSize = 60; // Account for heart size
    const padding = 30;

    // Define the center exclusion zone (where important content is)
    // Make it larger to really avoid the content area
    const centerExclusionWidth = window.innerWidth * 0.6; // 60% of width
    const centerExclusionHeight = window.innerHeight * 0.7; // 70% of height
    const centerExclusionX = (window.innerWidth - centerExclusionWidth) / 2;
    const centerExclusionY = (window.innerHeight - centerExclusionHeight) / 2;

    let x, y;
    let attempts = 0;
    const maxAttempts = 50;

    do {
        x = padding + Math.random() * (window.innerWidth - heartSize - padding * 2);
        y = padding + Math.random() * (window.innerHeight - heartSize - padding * 2);
        attempts++;

        // Check if position is outside the center exclusion zone
        const isOutsideExclusion =
            x < centerExclusionX ||
            x > centerExclusionX + centerExclusionWidth ||
            y < centerExclusionY ||
            y > centerExclusionY + centerExclusionHeight;

        if (isOutsideExclusion || attempts >= maxAttempts) {
            break;
        }
    } while (true);

    return { x, y };
}

// Handle Heart Click
function handleHeartClick(heart) {
    // Prevent multiple clicks
    if (heart.classList.contains('clicked')) return;

    heart.classList.add('clicked');
    heartsClicked++;

    // Update heart meter
    updateHeartMeter();

    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 500);

    // Check if all hearts are clicked
    if (heartsClicked >= totalHearts) {
        setTimeout(() => {
            showLoveMessage();
        }, 600);
    }
}

// Update Heart Meter
function updateHeartMeter() {
    const percentage = Math.round((heartsClicked / totalHearts) * 100);
    heartMeterFill.style.width = percentage + '%';
    heartPercentage.textContent = percentage;
}

// Show Love Message
function showLoveMessage() {
    loveModal.classList.remove('hidden');

    // Optional: Reset hearts after 5 seconds
    setTimeout(() => {
        resetHearts();
    }, 5000);
}

// Close Love Modal
function closeLoveModal() {
    loveModal.classList.add('hidden');
}

// Reset Hearts (Optional - creates new hearts)
function resetHearts() {
    heartsClicked = 0;
    updateHeartMeter();
    createFloatingHearts();
}

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
