document.addEventListener('DOMContentLoaded', () => {

    // --- Magical Particle System ---
    const bgContainer = document.querySelector('.magical-bg');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && bgContainer) {

        // Helper to create random numbers
        const random = (min, max) => Math.random() * (max - min) + min;

        // 1. Glitter/Sparkles
        const createSparkle = () => {
            const sparkle = document.createElement('div');
            sparkle.classList.add('magic-particle', 'sparkle');

            // Random positioning
            sparkle.style.left = `${random(0, 100)}%`;
            sparkle.style.top = `${random(0, 100)}%`;

            // Random animation properties
            const duration = random(2, 5);
            const delay = random(0, 5);
            sparkle.style.animation = `twinkle ${duration}s ease-in-out ${delay}s infinite`;

            bgContainer.appendChild(sparkle);
        };

        // Create initial batch of sparkles
        for (let i = 0; i < 50; i++) {
            createSparkle();
        }

        // 2. Floating Hearts
        const createHeart = () => {
            const heart = document.createElement('div');
            heart.classList.add('magic-particle', 'heart-particle');
            heart.innerHTML = '❤'; // Simple unicode heart

            heart.style.left = `${random(0, 100)}%`;
            heart.style.top = `${random(100, 120)}%`; // Start below screen
            heart.style.fontSize = `${random(0.8, 1.5)}rem`;
            heart.style.color = Math.random() > 0.5 ? 'rgba(255, 192, 203, 0.4)' : 'rgba(211, 166, 37, 0.4)'; // Light pink or gold

            const duration = random(6, 12);
            heart.style.animation = `float-up ${duration}s linear forwards`;

            bgContainer.appendChild(heart);

            // Cleanup
            setTimeout(() => {
                heart.remove();
            }, duration * 1000);
        };

        // Continually create hearts
        setInterval(createHeart, 2000);


        // 3. Wand Trails (Shooting Stars)
        const createWandTrail = () => {
            const trail = document.createElement('div');
            trail.classList.add('magic-particle', 'wand-trail');

            // Random start position (mostly left side or bottom)
            // We'll actually handle the movement entirely in CSS for performance
            // just varying the start delay and maybe vertical offset slightly if needed
            // But for a simple diagonal shot, pure CSS keyframes are best.
            // We can randomize where it "starts" slightly by adjusting top/left in CSS or here.

            const startY = random(0, 100);
            trail.style.top = `${startY}%`;
            trail.style.left = '-50px';

            const duration = random(4, 7);
            trail.style.animation = `shoot-across ${duration}s ease-out forwards`;

            bgContainer.appendChild(trail);

            setTimeout(() => {
                trail.remove();
            }, duration * 1000);
        };

        // Occasional shooting trail
        setInterval(createWandTrail, 8000);
    }

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        revealElements.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('visible');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once on load


    // --- Button Interactions ---
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const celebrationMsg = document.getElementById('celebration-message');
    const proposalSection = document.getElementById('proposal');

    // "No" Button Logic - The tricky wizard button
    const moveNoButton = () => {
        // 1. Change text FIRST so we measure the new size (which might be larger)
        const texts = ["Are you sure?", "Really?", "Think again!", "Expelliarmus!", "Nope!", "Try again!", "Too slow!"];
        noBtn.innerText = texts[Math.floor(Math.random() * texts.length)];

        // 2. Get viewport dimensions
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        // 3. Get new button dimensions
        // We need to ensure the browser has updated the layout for the new text
        const btnRect = noBtn.getBoundingClientRect();
        const btnWidth = btnRect.width;
        const btnHeight = btnRect.height;

        // 4. Calculate formatted safe boundaries
        // We use a safe padding ensuring it doesn't touch the very edge
        const padding = 20;

        // Ensure we don't return a negative range if the screen is tiny
        const maxX = Math.max(0, viewportWidth - btnWidth - padding);
        const maxY = Math.max(0, viewportHeight - btnHeight - padding);

        // Random position within safe area (padding ... max-padding)
        const randomX = Math.random() * (maxX - padding) + padding;
        const randomY = Math.random() * (maxY - padding) + padding;

        // 5. Apply new position
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;

        // Ensure z-index is high so it floats above everything
        noBtn.style.zIndex = '1000';
    };

    // Events for the "No" button
    noBtn.addEventListener('mouseover', moveNoButton);
    // Touch event for mobile users
    noBtn.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent click
        moveNoButton();
    });
    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveNoButton();
    });


    // "Yes" Button Logic - The magical celebration
    yesBtn.addEventListener('click', () => {
        // 1. Confetti Explosion
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // multiple confetti sources
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);

        // 2. Hide Buttons & Show Message
        yesBtn.style.display = 'none';
        noBtn.style.display = 'none';
        celebrationMsg.classList.remove('hidden');

        // 3. Scroll to message if needed
        celebrationMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // 4. Change background slightly or add more magic
        document.body.style.overflow = 'hidden'; // Stop scrolling for a moment to focus
        /* setTimeout(() => { document.body.style.overflow = 'auto'; }, 2000); */
    });

    // --- Dynamic Greeting ---
    // In a real app, this might come from a URL param
    // const urlParams = new URLSearchParams(window.location.search);
    // const name = urlParams.get('name') || "[Name]";
    // document.getElementById('partner-name').innerText = name;

});
