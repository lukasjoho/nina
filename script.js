// Laser Show Animation
class LaserShow {
    constructor(container) {
        this.container = container;
        this.lasers = [];
        this.colors = ['#ff00ff', '#00ffff', '#ffff00', '#ff0080', '#00ff80', '#8000ff'];
        this.init();
    }

    init() {
        // Create multiple laser beams
        for (let i = 0; i < 15; i++) {
            this.createLaser();
        }
        this.animate();
    }

    createLaser() {
        const laser = document.createElement('div');
        laser.className = 'laser-beam';
        
        const color = this.colors[Math.floor(Math.random() * this.colors.length)];
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;
        const angle = Math.random() * 360;
        const length = 20 + Math.random() * 30;
        const speed = 0.5 + Math.random() * 1;
        
        laser.style.position = 'absolute';
        laser.style.width = '2px';
        laser.style.height = length + '%';
        laser.style.background = `linear-gradient(to bottom, ${color}, transparent)`;
        laser.style.boxShadow = `0 0 10px ${color}, 0 0 20px ${color}, 0 0 30px ${color}`;
        laser.style.left = startX + '%';
        laser.style.top = startY + '%';
        laser.style.transformOrigin = 'top center';
        laser.style.transform = `rotate(${angle}deg)`;
        laser.style.opacity = '0.8';
        laser.style.transition = 'opacity 0.3s';
        
        // Store animation properties
        laser.dataset.angle = angle;
        laser.dataset.speed = speed;
        laser.dataset.startX = startX;
        laser.dataset.startY = startY;
        laser.dataset.color = color;
        
        this.container.appendChild(laser);
        this.lasers.push(laser);
    }

    animate() {
        this.lasers.forEach((laser, index) => {
            const angle = parseFloat(laser.dataset.angle);
            const speed = parseFloat(laser.dataset.speed);
            const startX = parseFloat(laser.dataset.startX);
            const startY = parseFloat(laser.dataset.startY);
            
            // Update angle for rotation
            const newAngle = angle + speed;
            laser.dataset.angle = newAngle;
            
            // Calculate new position (circular movement)
            const time = Date.now() * 0.001;
            const radius = 30 + Math.sin(time + index) * 10;
            const x = startX + Math.cos(time * speed + index) * radius;
            const y = startY + Math.sin(time * speed + index) * radius;
            
            laser.style.transform = `translate(${x - startX}%, ${y - startY}%) rotate(${newAngle}deg)`;
            
            // Random opacity flicker
            if (Math.random() > 0.95) {
                laser.style.opacity = Math.random() > 0.5 ? '0.3' : '0.9';
            }
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize Laser Show
document.addEventListener('DOMContentLoaded', () => {
    const laserContainer = document.getElementById('laserContainer');
    new LaserShow(laserContainer);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Booking Form Handler
    const bookingForm = document.getElementById('bookingForm');
    const formMessage = document.getElementById('formMessage');
    
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(bookingForm);
        const data = Object.fromEntries(formData);
        
        // Simple validation
        if (!data.name || !data.email || !data.eventType || !data.date || !data.location) {
            showMessage('Bitte füllen Sie alle Pflichtfelder aus.', 'error');
            return;
        }
        
        // Simulate form submission (in production, send to server)
        console.log('Booking Request:', data);
        
        // Show success message
        showMessage('Vielen Dank für Ihre Anfrage! Ich werde mich in Kürze bei Ihnen melden.', 'success');
        
        // Reset form
        bookingForm.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    });
    
    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
    }
    
    // Add parallax effect to hero section
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const hero = document.querySelector('.hero');
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / 500);
        }
    });
});

