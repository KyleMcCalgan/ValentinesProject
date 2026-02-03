// Confetti Animation System

// Confetti Colors (Valentine's theme)
const confettiColors = [
    '#8b2332', // Deep Red
    '#a84655', // Rose Red
    '#c47482', // Dusty Rose
    '#6b4c5c', // Mauve
    '#d4a5a5', // Blush
    '#FFFFFF', // White
    '#f5e6e8', // Pale Pink
    '#9b6b7f'  // Muted Purple
];

// Create Confetti
function createConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    const confettiCount = 150; // Number of confetti pieces

    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            createConfettiPiece(confettiContainer);
        }, i * 15); // Stagger the creation
    }

    // Clean up after animation
    setTimeout(() => {
        confettiContainer.innerHTML = '';
    }, 5000);
}

// Create Individual Confetti Piece
function createConfettiPiece(container) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti-piece');

    // Random color
    const randomColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
    confetti.style.backgroundColor = randomColor;

    // Random starting position (x-axis)
    const randomX = Math.random() * window.innerWidth;
    confetti.style.left = randomX + 'px';

    // Random size
    const randomSize = 5 + Math.random() * 10;
    confetti.style.width = randomSize + 'px';
    confetti.style.height = randomSize + 'px';

    // Random shape (square or rectangle)
    if (Math.random() > 0.5) {
        confetti.style.width = randomSize + 'px';
        confetti.style.height = randomSize * 0.5 + 'px';
    }

    // Random animation duration
    const duration = 2 + Math.random() * 2;
    confetti.style.animationDuration = duration + 's';

    // Random rotation
    const randomRotation = Math.random() * 360;
    confetti.style.transform = `rotate(${randomRotation}deg)`;

    // Add to container
    container.appendChild(confetti);

    // Remove after animation completes
    setTimeout(() => {
        confetti.remove();
    }, duration * 1000);
}

// Alternative: Create Heart-shaped Confetti
function createHeartConfetti() {
    const confettiContainer = document.getElementById('confettiContainer');
    const heartCount = 50;

    for (let i = 0; i < heartCount; i++) {
        setTimeout(() => {
            createHeartPiece(confettiContainer);
        }, i * 30);
    }

    setTimeout(() => {
        confettiContainer.innerHTML = '';
    }, 5000);
}

// Create Individual Heart Piece
function createHeartPiece(container) {
    const heart = document.createElement('div');
    heart.style.position = 'absolute';
    heart.style.fontSize = (10 + Math.random() * 20) + 'px';
    heart.textContent = '❤️';
    heart.style.top = '-50px';
    heart.style.left = Math.random() * window.innerWidth + 'px';
    heart.style.opacity = '1';
    heart.style.pointerEvents = 'none';

    const duration = 2 + Math.random() * 2;
    heart.style.animation = `confettiFall ${duration}s linear forwards`;

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Export function (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { createConfetti, createHeartConfetti };
}
