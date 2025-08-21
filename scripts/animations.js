// Create floating elements dynamically
function createFloatingElements() {
    const sections = ['hero', 'about'];
    
    sections.forEach(section => {
        const sectionElement = document.querySelector(`.${section}`);
        if (!sectionElement) return;
        
        // Create starfish
        for (let i = 0; i < 3; i++) {
            const starfish = document.createElement('div');
            starfish.classList.add('floating-starfish');
            starfish.style.left = `${Math.random() * 90 + 5}%`;
            starfish.style.top = `${Math.random() * 70 + 15}%`;
            starfish.style.animationDelay = `${Math.random() * 10}s`;
            sectionElement.appendChild(starfish);
        }
        
        // Create seashells
        for (let i = 0; i < 3; i++) {
            const seashell = document.createElement('div');
            seashell.classList.add('floating-seashell');
            seashell.style.left = `${Math.random() * 90 + 5}%`;
            seashell.style.top = `${Math.random() * 70 + 15}%`;
            seashell.style.animationDelay = `${Math.random() * 10}s`;
            sectionElement.appendChild(seashell);
        }
        
        // Create bubbles for about section
        if (section === 'about') {
            for (let i = 0; i < 5; i++) {
                const bubble = document.createElement('div');
                bubble.classList.add('floating-bubbles');
                bubble.style.left = `${Math.random() * 90 + 5}%`;
                bubble.style.animationDelay = `${Math.random() * 5}s`;
                sectionElement.appendChild(bubble);
            }
        }
    });
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createFloatingElements();
    
    // Add hover effects to tech icons
    const techIcons = document.querySelectorAll('.tech-icon');
    techIcons.forEach(icon => {
        icon.addEventListener('mouseenter', () => {
            icon.style.transform = 'translateY(-5px) scale(1.1)';
        });
        
        icon.addEventListener('mouseleave', () => {
            icon.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add subtle background gradient shift on scroll
    window.addEventListener('scroll', () => {
        const scrollPercentage = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        document.body.style.background = `linear-gradient(to bottom, 
            hsl(${210 - scrollPercentage * 60}, 70%, 75%), 
            hsl(${60 - scrollPercentage * 30}, 80%, 85%))`;
    });
});
// Create additional beach elements
function createBeachElements() {
    const heroSection = document.querySelector('.hero');
    
    // Create more floating elements
    for (let i = 0; i < 5; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('floating-bubbles');
        bubble.style.left = `${Math.random() * 90 + 5}%`;
        bubble.style.animationDelay = `${Math.random() * 5}s`;
        heroSection.appendChild(bubble);
    }
    
    // Create seagulls
    for (let i = 0; i < 2; i++) {
        const seagull = document.createElement('div');
        seagull.classList.add('seagull');
        seagull.style.top = `${Math.random() * 30 + 10}%`;
        seagull.style.left = `${Math.random() * 20}%`;
        seagull.style.animationDelay = `${Math.random() * 5}s`;
        heroSection.appendChild(seagull);
    }
}

// Update the DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', () => {
    createFloatingElements();
    createBeachElements(); // Add this line
    
    // ... rest of existing code
});