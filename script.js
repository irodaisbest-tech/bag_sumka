// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation
const reveals = document.querySelectorAll('.reveal');

function reveal() {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;

    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
}

window.addEventListener('scroll', reveal);
// Trigger once on load
reveal();

// Configurator Logic
const configImage = document.getElementById('config-image');

// Map configurations to some luxury Unsplash images to simulate the bespoke experience
const configImages = {
    'atlas': 'images/ikat_beige.jpg',
    'suzani': 'images/media__1779384489543.jpg',
    'bukhara': 'images/bukhara.png',
    'matte': 'images/media__1779384479974.jpg',
    'glossy': 'images/media__1779384483875.jpg',
    'hardware': 'images/leather.png'
};

window.updateConfig = function(type) {
    // Basic effect to fade out, change source, fade in
    configImage.style.opacity = '0';
    
    // Update active button states within the parent
    event.target.parentElement.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    setTimeout(() => {
        configImage.src = configImages[type] || configImages['atlas'];
        configImage.style.opacity = '1';
    }, 500);
};
