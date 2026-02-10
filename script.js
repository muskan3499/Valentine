document.addEventListener('DOMContentLoaded', () => {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const modal = document.getElementById('modal');
    const closeBtn = document.getElementById('closeBtn');
    const heartsContainer = document.getElementById('hearts');

    // Create floating hearts
    const createHeart = () => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 3 + 's';
        heart.style.fontSize = Math.random() * 20 + 10 + 'px';
        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    };

    setInterval(createHeart, 300);

    // No Button Logic: Smarter dodger
    const moveNoButton = (e) => {
        // Switch to fixed positioning if not already
        if (noBtn.style.position !== 'fixed') {
            const rect = noBtn.getBoundingClientRect();
            noBtn.style.left = `${rect.left}px`;
            noBtn.style.top = `${rect.top}px`;
            noBtn.style.width = `${rect.width}px`;
            noBtn.style.position = 'fixed';
            noBtn.style.margin = '0';
        }

        const margin = 50;
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        let newX, newY;

        // Try to move AWAY from the cursor if event exists
        if (e && e.clientX) {
            const mouseX = e.clientX;
            const mouseY = e.clientY;

            // Calculate a point that is visually away from the cursor
            // We'll pick a random spot but bias it to be in a different quadrant
            const midX = window.innerWidth / 2;
            const midY = window.innerHeight / 2;

            newX = mouseX > midX ?
                margin + Math.random() * (midX - btnWidth) :
                midX + Math.random() * (midX - btnWidth - margin);

            newY = mouseY > midY ?
                margin + Math.random() * (midY - btnHeight) :
                midY + Math.random() * (midY - btnHeight - margin);
        } else {
            newX = margin + Math.random() * (window.innerWidth - btnWidth - margin * 2);
            newY = margin + Math.random() * (window.innerHeight - btnHeight - margin * 2);
        }

        noBtn.style.left = `${newX}px`;
        noBtn.style.top = `${newY}px`;

        noBtn.classList.add('wiggle');
        setTimeout(() => noBtn.classList.remove('wiggle'), 300);
    };

    // Trigger movement when mouse gets close (more effective than just mouseenter)
    document.addEventListener('mousemove', (e) => {
        const rect = noBtn.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distance = Math.sqrt(
            Math.pow(e.clientX - centerX, 2) +
            Math.pow(e.clientY - centerY, 2)
        );

        if (distance < 100) {
            moveNoButton(e);
        }
    });

    noBtn.addEventListener('click', (e) => {
        e.preventDefault();
        moveNoButton(e);
    });

    // Yes Button Logic
    yesBtn.addEventListener('click', () => {
        // Confetti!
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff4d6d', '#ffccd5', '#c9184a', '#ffffff']
        });

        // Show Modal
        setTimeout(() => {
            modal.classList.add('active');
        }, 500);
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
});
