const globeWrapper = document.getElementById('globeWrapper');
const particlesContainer = document.getElementById('particles');
const worldIcon = document.getElementById('worldIcon');
const subIcon = document.getElementById('subIcon');
const themeLabel = document.getElementById('themeLabel');
const body = document.body;

const themes = [
    {
        name: "Santa's Arrival",
        bg: "radial-gradient(circle at center, #0f2027, #203a43, #2c5364)", 
        main: "🎅",
        sub: "🦌",
        particleType: "snow",
        particleColor: "white"
    },
    {
        name: "Sweet Feast",
        bg: "radial-gradient(circle at center, #5c258d, #4389a2)",
        main: "🎂",
        sub: "🥛",
        particleType: "crumbs",
        particleColor: "#ffeaa7"
    },
    {
        name: "Christmas Morning",
        bg: "radial-gradient(circle at center, #134e5e, #71b280)",
        main: "🎄",
        sub: "🎁",
        particleType: "sparkle",
        particleColor: "#ffd700"
    },
    {
        name: "Frosty & Friends",
        bg: "radial-gradient(circle at center, #83a4d4, #b6fbff)",
        main: "☃️",
        sub: "❄️",
        particleType: "heavy-snow",
        particleColor: "white"
    },
    {
        name: "Cozy Hearth",
        bg: "radial-gradient(circle at center, #520202, #240b0b)",
        main: "🧦",
        sub: "🔥",
        particleType: "embers",
        particleColor: "#ff7675"
    }
];

let currentThemeIndex = 0;
let isShaking = false;

document.addEventListener('mousemove', (e) => {
    if(isShaking) return;
    
    const x = e.clientX;
    const y = e.clientY;
    const midX = window.innerWidth / 2;
    const midY = window.innerHeight / 2;
    const offsetX = (x - midX) / 25;
    const offsetY = (y - midY) / 25;
    
    globeWrapper.style.transform = `rotateX(${-offsetY}deg) rotateY(${offsetX}deg)`;
});

function createParticle(forceBurst = false) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    
    const theme = themes[currentThemeIndex];
    const size = Math.random() * 5 + 3;
    const startLeft = Math.random() * 100;
    const duration = forceBurst ? Math.random() * 1 + 0.5 : Math.random() * 4 + 2;
    
    particle.style.left = `${startLeft}%`;
    particle.style.top = `-10px`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.background = theme.particleColor;

    if (theme.particleType === 'sparkle') {
        particle.style.borderRadius = '0%'; 
        particle.style.transform = `rotate(${Math.random() * 360}deg)`;
        particle.style.boxShadow = `0 0 5px ${theme.particleColor}`;
    } else if (theme.particleType === 'embers') {
        particle.style.boxShadow = '0 0 10px #ff4500';
    } else {
        particle.style.borderRadius = '50%';
        particle.style.boxShadow = '0 0 2px rgba(255,255,255,0.5)';
    }

    particlesContainer.appendChild(particle);

    const fallDistance = 340;
    const drift = Math.random() * 60 - 30;

    const animation = particle.animate([
        { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${drift}px, ${fallDistance}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
    ], {
        duration: duration * 1000,
        easing: 'linear'
    });

    animation.onfinish = () => particle.remove();
}

let particleInterval;

function startParticleSystem() {
    clearInterval(particleInterval);
    particleInterval = setInterval(() => createParticle(), 150);
}

document.getElementById('shakeBtn').addEventListener('click', () => {
    isShaking = true;
    globeWrapper.classList.add('shaking');
    
    for(let i=0; i<50; i++) {
        setTimeout(() => createParticle(true), i * 5);
    }

    setTimeout(() => {
        globeWrapper.classList.remove('shaking');
        isShaking = false;
    }, 500);
});

document.getElementById('themeBtn').addEventListener('click', () => {
    currentThemeIndex = (currentThemeIndex + 1) % themes.length;
    applyTheme();
    
    particlesContainer.innerHTML = '';
});

function applyTheme() {
    const theme = themes[currentThemeIndex];
    
    body.style.background = theme.bg;
    worldIcon.textContent = theme.main;
    subIcon.textContent = theme.sub;
    themeLabel.textContent = theme.name;
    
    globeWrapper.style.transform = 'rotateX(0) rotateY(0)';
}

startParticleSystem();
