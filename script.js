document.addEventListener('DOMContentLoaded', () => {

    const romanticQuotes = [
        { text: "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.", author: "Del Rosario Kyle" },
        { text: "I swear I couldn't love you more than I do right now, and yet I know I will tomorrow.", author: "Del Rosario Kyle" },
        { text: "If I had a flower for every time I thought of you... I could walk through my garden forever.", author: "Del Rosario Kyle" },
        { text: "You are my heart, my life, my one and only thought.", author: "Del Rosario Kyle" },
        { text: "Grow old along with me! The best is yet to be.", author: "Del Rosario Kyle" }
    ];

    const sweetCompliments = [
        "You make every single day brighter. 🌸",
        "Your smile is my absolute favorite thing in the universe. ✨",
        "Thank you for being my cozy safe space. 💕",
        "You're beautiful, smart, and perfect in every single way. 🎀",
        "I love you more than words could ever describe. 💗",
        "My life became a million times better the moment I met you. 🍀"
    ];

    // Document Elements Node Selectors
    const lockScreen = document.getElementById('lockScreen');
    const unlockBtn = document.getElementById('unlockBtn');
    const mainPhotoCard = document.getElementById('mainPhotoCard');
    const photoModal = document.getElementById('photoModal');
    const closeBtn = document.getElementById('closeBtn');
    const themeToggle = document.getElementById('themeToggle');
    const compText = document.getElementById('complimentText');
    const compBtn = document.getElementById('complimentBtn');
    const heartsBg = document.getElementById('heartsBg');
    const quoteDisplay = document.getElementById('quoteDisplay');
    const quoteAuthor = document.querySelector('.quote-author');

    // Random Romantic Quote Selector Engine
    function initializeQuote() {
        const randQuote = romanticQuotes[Math.floor(Math.random() * romanticQuotes.length)];
        if(quoteDisplay && quoteAuthor) {
            quoteDisplay.innerText = randQuote.text;
            quoteAuthor.innerText = `— ${randQuote.author} ✨`;
        }
    }
    initializeQuote();

    // Surprise Welcoming Screen Core Click Handler
    unlockBtn.addEventListener('click', () => {
        lockScreen.classList.add('hidden');
        triggerConfetti(2.0); 
    });

    // FIXED: Day & Night Atmosphere Switcher Engine (Spawns special interactive particle elements)
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('day-mode');
        document.body.classList.toggle('night-mode');
        
        const isNight = document.body.classList.contains('night-mode');
        themeToggle.innerText = isNight ? "🌙 Night Sparkle" : "☀️ Day Dream";
        
        // Blast decorative thematic custom color bursts on switch!
        triggerConfetti(0.6);
    });

    // Click photo picture frame to trigger big popup window modal
    mainPhotoCard.addEventListener('click', () => {
        photoModal.classList.add('open');
        triggerConfetti(1.8);
    });

    // Modal Close System Click Handler
    closeBtn.addEventListener('click', () => {
        photoModal.classList.remove('open');
        const mainEnv = document.getElementById('mainEnvelope');
        if (mainEnv) mainEnv.classList.remove('open');
    });

    // Text Compliment Box Randomizer Generator Trigger
    compBtn.addEventListener('click', () => {
        const rand = sweetCompliments[Math.floor(Math.random() * sweetCompliments.length)];
        compText.innerText = rand;
        triggerConfetti(0.5);
    });

    // Custom Interactive Cursor Glitter Sparkle Particle Engine
    function spawnSparkle(clientX, clientY) {
        // Dynamic decorative items depending on current atmosphere mode
        const isNight = document.body.classList.contains('night-mode');
        const icons = isNight ? ['✨', '⭐', '🌌', '🌙', '💖'] : ['🌸', '✨', '💖', '💕', '🎀'];
        
        const p = document.createElement('div');
        p.classList.add('petal-particle');
        p.innerText = icons[Math.floor(Math.random() * icons.length)];
        p.style.top = `${clientY}px`;
        p.style.left = `${clientX}px`;
        
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 50 + 20;
        p.style.setProperty('--mx', `${Math.cos(angle) * dist}px`);
        p.style.setProperty('--my', `${Math.sin(angle) * dist - 25}px`); 
        
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 800);
    }

    // Spawns tracking mouse micro-sparkles specifically when waving over the envelope
    document.addEventListener('mousemove', (e) => {
        if (e.target.closest('.envelope') || e.target.closest('.letter')) {
            if (Math.random() < 0.25) spawnSparkle(e.clientX, e.clientY);
        }
    });

    // Full-Screen Fireworks Canvas Confetti Engine
    function triggerConfetti(sec) {
        const end = Date.now() + (sec * 1000);
        const colors = ['#ff4782', '#ffb3c6', '#ffe3ec', '#ffccd5', '#ff99b6'];
        (function frame() {
            confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: colors });
            confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: colors });
            if (Date.now() < end) requestAnimationFrame(frame);
        }());
    }

    // Ambient Screen Space Particles Spawner Track (Adapts automatically to light/dark adjustments)
    setInterval(() => {
        const h = document.createElement('div');
        h.classList.add('floating-heart');
        
        const isNight = document.body.classList.contains('night-mode');
        const icons = isNight ? ['✨', '⭐', '🌙', '💖', '🔮'] : ['💖', '🌸', '✨', '💕', '💗'];
        
        h.innerText = icons[Math.floor(Math.random() * icons.length)];
        h.style.left = Math.random() * 100 + 'vw';
        h.style.animationDuration = (Math.random() * 3 + 4) + 's';
        h.style.fontSize = (Math.random() * 15 + 15) + 'px';
        heartsBg.appendChild(h);
        setTimeout(() => h.remove(), 7000);
    }, 400);
});

// Primary global envelope status toggle function trigger
function toggleEnvelope(element) {
    element.classList.toggle('open');
}