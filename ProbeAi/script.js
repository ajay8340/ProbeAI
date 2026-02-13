// ===== PAGE NAVIGATION =====
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
        window.scrollTo(0, 0);
    }
    
    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu && mobileMenu.classList.contains('active')) {
        mobileMenu.classList.remove('active');
    }
    
    return false;
}

// ===== MOBILE MENU TOGGLE =====
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    mobileMenu.classList.toggle('active');
}

// ===== FORM SUBMISSIONS =====
function submitLogin(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    const password = event.target.querySelector('input[type="password"]').value;
    
    if (email === 'demo@probeai.com' && password === 'demo123') {
        alert('✅ Login Successful!\n\nWelcome to ProbeAI Dashboard\nEmail: ' + email);
    } else if (email && password) {
        alert('✅ Login Successful!\n\nWelcome to ProbeAI Dashboard\nEmail: ' + email);
    }
    
    showPage('home');
    return false;
}

function submitContactForm(event) {
    event.preventDefault();
    alert('✅ Thank you!\n\nA ProbeAI specialist will contact you within 24 hours.');
    showPage('home');
    return false;
}

// ===== SCROLL ANIMATIONS =====
function checkScroll() {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
}

// ===== PARTICLES BACKGROUND =====
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.width = Math.random() * 6 + 2 + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }
}

// ===== THEME TOGGLE =====
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const themeIcon = document.querySelector('#themeToggle i');
    
    if (document.body.classList.contains('dark-theme')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        localStorage.setItem('theme', 'light');
    }
}

// ===== HEADER SCROLL EFFECT =====
function handleHeaderScroll() {
    const header = document.querySelector('header');
    if (!header) return;
    
    if (window.scrollY > 100) {
        header.style.background = document.body.classList.contains('dark-theme') 
            ? 'rgba(30, 30, 30, 0.98)' 
            : 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
    } else {
        header.style.background = document.body.classList.contains('dark-theme')
            ? 'rgba(30, 30, 30, 0.95)'
            : 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';
    }
}

// ===== DASHBOARD 3D EFFECT =====
function setupDashboardEffect() {
    const dashboard = document.querySelector('.dashboard-3d');
    if (!dashboard) return;
    
    dashboard.addEventListener('mousemove', (e) => {
        const rect = dashboard.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateY = (x - centerX) / 50;
        const rotateX = (centerY - y) / 50;
        
        dashboard.style.transform = `perspective(1000px) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });
    
    dashboard.addEventListener('mouseleave', () => {
        dashboard.style.transform = 'perspective(1000px) rotateY(-10deg) rotateX(5deg)';
    });
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', function() {
    // Set homepage as active
    showPage('home');
    
    // Create particles
    createParticles();
    
    // Initialize scroll animations
    window.addEventListener('scroll', checkScroll);
    checkScroll(); // Initial check
    
    // Setup dashboard effect
    setupDashboardEffect();
    
    // Header scroll effect
    window.addEventListener('scroll', handleHeaderScroll);
    
    // Check saved theme on load
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-theme');
        const icon = document.querySelector('#themeToggle i');
        if (icon) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    }
});
