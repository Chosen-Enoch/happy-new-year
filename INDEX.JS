// Canvas Setup for Fireworks
const canvas = document.getElementById('fireworks-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Initialize Background Decorations
function initBackgroundDecorations() {
    createStars();
    createFloatingShapes();
}

// Create Twinkling Stars
function createStars() {
    const starsContainer = document.querySelector('.stars-container');
    const starCount = Math.floor(window.innerWidth / 50);
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = (Math.random() * 3) + 's';
        starsContainer.appendChild(star);
    }
}

// Create Floating Shapes
function createFloatingShapes() {
    const container = document.querySelector('.floating-shapes');
    
    const shapes = [
        { class: 'shape shape-1', content: '✨' },
        { class: 'shape shape-2', content: '🎊' },
        { class: 'shape shape-3', content: '⭐' },
        { class: 'shape shape-4', content: '🎆' },
        { class: 'shape shape-5', content: '💫' }
    ];
    
    shapes.forEach(shape => {
        const shapeEl = document.createElement('div');
        shapeEl.className = shape.class;
        container.appendChild(shapeEl);
    });
}

// Variables
let nameInput = document.getElementById('nameInput');
let celebrateBtn = document.getElementById('celebrateBtn');
let inputSection = document.getElementById('input-section');
let celebrationSection = document.getElementById('celebration-section');
let nameDisplay = document.querySelector('.name-display');
let restartBtn = document.getElementById('restartBtn');
let nameBgDisplay = document.querySelector('.name-background-display');

// Fireworks Array
let particles = [];

// Enhanced Particle Class for Fireworks
class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 4 + 2;
        this.speedX = (Math.random() - 0.5) * 10;
        this.speedY = (Math.random() - 0.5) * 10;
        this.color = this.getRandomColor();
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.008;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
    }

    getRandomColor() {
        const colors = ['#FFD700', '#2dc49eff', '#00CED1', '#00FF00', '#FF69B4', 
                       '#00FFFF', '#212115ff', '#FF00FF', '#00FF7F', '#FF4500',
                       '#dfcbdfff', '#5fe284ff', '#32FF00', '#FFFF00', '#FF6EC7',
                       '#00FF88', '#411241ff', '#FFFF00', '#00FFFF', '#FF00FF'];
        return colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += 0.15; // Gravity
        this.speedX *= 0.99; // Air resistance
        this.life -= this.decay;
        this.rotation += this.rotationSpeed;
        this.size *= 0.98;
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        
        // Draw star-shaped particles instead of circles
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        
        // Draw star
        this.drawStar(ctx, 0, 0, 5, this.size, this.size * 0.4);
        
        ctx.restore();
    }

    drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
        let rot = Math.PI / 2 * 3;
        let step = Math.PI / spikes;

        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);
        for (let i = 0; i < spikes; i++) {
            ctx.lineTo(cx + Math.cos(rot) * outerRadius, cy + Math.sin(rot) * outerRadius);
            rot += step;
            ctx.lineTo(cx + Math.cos(rot) * innerRadius, cy + Math.sin(rot) * innerRadius);
            rot += step;
        }
        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        ctx.fill();
    }
}

// Create Firework Burst with enhanced effect
function createFireworks(x, y, count = 50) {
    for (let i = 0; i < count; i++) {
        particles.push(new Particle(x, y));
    }
    
    // Create glow effect
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, 200);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, 200, 0, Math.PI * 2);
    ctx.fill();
}

// Animation Loop with improved rendering
function animateFireworks() {
    // Create darker trail effect for better contrast
    ctx.fillStyle = 'rgba(10, 10, 30, 0.15)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();

        if (particles[i].life <= 0) {
            particles.splice(i, 1);
        }
    }

    if (particles.length > 0) {
        requestAnimationFrame(animateFireworks);
    }
}

// Continuous Fireworks on Celebration with better timing
function startContinuousFireworks() {
    const interval = setInterval(() => {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.6;
        const intensity = Math.random() * 40 + 40;
        createFireworks(x, y, intensity);
        animateFireworks();
    }, 250);

    setTimeout(() => clearInterval(interval), 10000);
}

// Enhanced Handle Celebrate Button Click
celebrateBtn.addEventListener('click', celebrate);
nameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        celebrate();
    }
});

function celebrate() {
    const name = nameInput.value.trim();

    if (name === '') {
        // Shake animation on empty input
        nameInput.style.animation = 'none';
        setTimeout(() => {
            nameInput.style.animation = 'shake 0.5s ease-in-out 3';
        }, 10);
        return;
    }

    // Disable button during celebration
    celebrateBtn.disabled = true;

    // Hide input section
    inputSection.style.display = 'none';

    // Change background image for celebration
    const backgroundImg = document.querySelector('.background-img');
    backgroundImg.src = 'celebration.jpeg';
    document.body.classList.add('celebration-active');

    // Show celebration section
    celebrationSection.classList.remove('hidden');

    // Display name with animation
    nameDisplay.textContent = name.toUpperCase();
    
    // Display name in background
    nameBgDisplay.textContent = name.toUpperCase();

    // Trigger multiple fireworks bursts
    createFireworks(canvas.width / 2, canvas.height / 2, 150);
    setTimeout(() => {
        createFireworks(canvas.width / 4, canvas.height / 3, 120);
    }, 100);
    setTimeout(() => {
        createFireworks((canvas.width * 3) / 4, canvas.height / 3, 120);
    }, 200);

    // Start continuous fireworks
    startContinuousFireworks();

    // Trigger confetti
    createConfetti();

    // Animate celebration
    animateFireworks();

    // Play celebratory audio
    playAudio();
}

// Enhanced Confetti Creation
function createConfetti() {
    const container = document.querySelector('.confetti-container');
    const confettiCount = 80;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        
        const size = Math.random() * 15 + 8;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        confetti.style.background = getRandomGradientColor();
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        
        const duration = Math.random() * 3 + 2.5;
        const delay = Math.random() * 0.5;
        confetti.style.animation = `fall ${duration}s linear ${delay}s forwards`;
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.style.opacity = '0.9';

        container.appendChild(confetti);

        // Remove after animation
        setTimeout(() => confetti.remove(), (duration + delay) * 1000);
    }
}

function getRandomGradientColor() {
    const colors = ['#FFD700', '#FF1493', '#00CED1', '#FFA500', '#00FF00', 
                   '#FF69B4', '#87CEEB', '#FF6347', '#32CD32', '#FFB6C1'];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Add confetti fall animation with better motion
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);

// Enhanced Audio - Creates musical celebration
function playAudio() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Create celebration sound pattern - 2026 theme
        const melody = [
            { freq: 523.25, duration: 0.15 },  // C
            { freq: 659.25, duration: 0.15 },  // E
            { freq: 783.99, duration: 0.15 },  // G
            { freq: 1046.50, duration: 0.3 },  // C (high)
            { freq: 987.77, duration: 0.15 },  // B
            { freq: 1046.50, duration: 0.3 }   // C (high)
        ];
        
        let currentTime = audioContext.currentTime;

        melody.forEach(({ freq, duration }, index) => {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();
            const envelope = audioContext.createGain();

            osc.connect(gain);
            gain.connect(envelope);
            envelope.connect(audioContext.destination);

            osc.frequency.value = freq;
            osc.type = 'sine';

            const startTime = currentTime + index * 0.16;
            
            envelope.gain.setValueAtTime(0.4, startTime);
            envelope.gain.exponentialRampToValueAtTime(0.01, startTime + duration);

            osc.start(startTime);
            osc.stop(startTime + duration);
        });

        // Extra celebratory burst
        setTimeout(() => {
            const osc = audioContext.createOscillator();
            const gain = audioContext.createGain();

            osc.connect(gain);
            gain.connect(audioContext.destination);

            osc.frequency.value = 1046.50;
            osc.type = 'triangle';

            gain.gain.setValueAtTime(0.3, audioContext.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.4);

            osc.start(audioContext.currentTime);
            osc.stop(audioContext.currentTime + 0.4);
        }, 1200);
    } catch (e) {
        console.log('Audio context not available');
    }
}

// Handle Restart Button
restartBtn.addEventListener('click', () => {
    // Clear particles
    particles = [];

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Change background image back to original
    const backgroundImg = document.querySelector('.background-img');
    backgroundImg.src = 'mine.jpeg';
    document.body.classList.remove('celebration-active');

    // Reset sections
    celebrationSection.classList.add('hidden');
    inputSection.style.display = 'block';

    // Clear input
    nameInput.value = '';
    celebrateBtn.disabled = false;
    nameInput.focus();
    
    // Clear background name display
    nameBgDisplay.textContent = '';
    nameBgDisplay.style.opacity = '0';

    // Reset animations
    inputSection.style.animation = 'none';
    setTimeout(() => {
        inputSection.style.animation = 'slideIn 0.8s ease-out';
    }, 10);
});

// Handle Window Resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// Focus on input on load
window.addEventListener('load', () => {
    initBackgroundDecorations();
    nameInput.focus();
});

// Prevent text selection during celebration
document.addEventListener('selectstart', (e) => {
    if (celebrationSection.classList.contains('hidden') === false) {
        e.preventDefault();
    }
});
