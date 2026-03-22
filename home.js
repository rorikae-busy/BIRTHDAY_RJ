const container = document.querySelector('.confetti-container');

const colors = ['#ff4d6d', '#ffd93d', '#6bcBef', '#95e06c', '#c77dff'];

function createConfetti() {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';

    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.backgroundColor =
        colors[Math.floor(Math.random() * colors.length)];

    const size = Math.random() * 10 + 6;
    confetti.style.width = size + 'px';
    confetti.style.height = size + 'px';

    confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';

    // random sideways drift
    confetti.style.setProperty('--drift', `${Math.random() * 100 - 50}px`);

    container.appendChild(confetti);

    setTimeout(() => {
        confetti.remove();
    }, 5000);
}

setInterval(() => {
    for (let i = 0; i < 6; i++) {
        createConfetti();
    }
}, 250);