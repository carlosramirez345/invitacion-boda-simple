// 1. Control de Audio
const audioBtn = document.getElementById('audio-toggle');
const bgMusic = document.getElementById('bg-music');
const audioStatus = document.getElementById('audio-status');

audioBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        audioStatus.textContent = 'Pause';
    } else {
        bgMusic.pause();
        audioStatus.textContent = 'Play';
    }
});

// 2. Countdown Logic
const eventDate = new Date('Dec 26, 2026 18:00:00').getTime();

const countdownTimer = setInterval(() => {
    const now = new Date().getTime();
    const distance = eventDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById('countdown').innerHTML = `
        <div class="time-box">${days} <span>Días</span></div>
        <div class="time-box">${hours} <span>Hrs</span></div>
        <div class="time-box">${minutes} <span>Min</span></div>
    `;

    if (distance < 0) {
        clearInterval(countdownTimer);
        document.getElementById('countdown').innerHTML = "¡El gran día ha llegado!";
    }
}, 1000);