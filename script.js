// Navigation functionality
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
const sidebar = document.querySelector('.sidebar');

// Show specific page
function showPage(targetId) {
    // Hide all sections
    contentSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    
    // Update active nav item
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === targetId) {
            item.classList.add('active');
        }
    });
    
    // Close sidebar on mobile
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('active');
    }
}

// Navigation click handlers
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = item.getAttribute('data-page');
        showPage(targetId);
        
        // Smooth scroll to top
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// Mobile menu toggle
function createMobileToggle() {
    const toggle = document.createElement('button');
    toggle.className = 'mobile-menu-toggle';
    toggle.innerHTML = '☰';
    toggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
    document.body.appendChild(toggle);
}

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    showPage('intro');
    createMobileToggle();
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !e.target.classList.contains('mobile-menu-toggle')) {
                sidebar.classList.remove('active');
            }
        }
    });
    
    // Add entrance animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.interest-block, .goal-box, .timeline-item, .hobby-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    const currentSection = document.querySelector('.content-section.active');
    if (!currentSection) return;
    
    const currentId = currentSection.id;
    let nextId;
    
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        if (currentId === 'intro') nextId = 'student';
        else if (currentId === 'student') nextId = 'career';
        else return;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        if (currentId === 'career') nextId = 'student';
        else if (currentId === 'student') nextId = 'intro';
        else return;
    } else {
        return;
    }
    
    e.preventDefault();
    showPage(nextId);
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth scroll on page load
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});
