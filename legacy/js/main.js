// Main JavaScript functionality for KCA Safety AI System

// DOM Elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

// Mobile Menu Toggle
function toggleMobileMenu() {
    const isOpen = mobileMenu.classList.contains('show');
    
    if (isOpen) {
        mobileMenu.classList.remove('show');
        mobileMenuBtn.innerHTML = '<i data-lucide="menu"></i>';
    } else {
        mobileMenu.classList.add('show');
        mobileMenuBtn.innerHTML = '<i data-lucide="x"></i>';
    }
    
    // Re-initialize Lucide icons
    lucide.createIcons();
}

// Navigation Functions
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        if (href === currentPage || 
            (currentPage === '' && href === 'index.html') ||
            (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Smooth Scrolling for Internal Links
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animation on Scroll
function initScrollAnimations() {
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
    const animatedElements = document.querySelectorAll('.feature-card, .stat-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Stats Counter Animation
function animateStats() {
    const statValues = document.querySelectorAll('.stat-value');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                
                // Extract numeric value
                const numericValue = parseInt(finalValue.replace(/[^\d]/g, ''));
                
                if (numericValue && !target.dataset.animated) {
                    target.dataset.animated = 'true';
                    animateValue(target, 0, numericValue, 2000, finalValue);
                }
            }
        });
    }, { threshold: 0.5 });
    
    statValues.forEach(stat => observer.observe(stat));
}

function animateValue(element, start, end, duration, originalText) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        
        // Format the number based on original text
        let formattedValue = Math.floor(current).toString();
        
        if (originalText.includes(',')) {
            formattedValue = formattedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
        
        if (originalText.includes('+')) {
            formattedValue += '+';
        }
        
        if (originalText.includes('<')) {
            formattedValue = '< ' + formattedValue + '초';
        }
        
        element.textContent = formattedValue;
    }, 16);
}

// Loading Animation
function showLoadingState(element) {
    element.innerHTML = `
        <div class="loading-spinner"></div>
        <p>데이터를 불러오는 중...</p>
    `;
}

function hideLoadingState(element, content) {
    element.innerHTML = content;
}

// Error Handling
function showError(element, message) {
    element.innerHTML = `
        <div class="error-message">
            <i data-lucide="alert-circle"></i>
            <p>${message}</p>
        </div>
    `;
    lucide.createIcons();
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function formatDate(date) {
    return new Intl.DateTimeFormat('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    }).format(date);
}

function formatTime(date) {
    return new Intl.DateTimeFormat('ko-KR', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
    }).format(date);
}

// Local Storage Helper
const Storage = {
    get: (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('Storage get error:', error);
            return null;
        }
    },
    
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Storage set error:', error);
            return false;
        }
    },
    
    remove: (key) => {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Storage remove error:', error);
            return false;
        }
    }
};

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Initialize mobile menu
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu when clicking on links
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('show')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (mobileMenu && mobileMenu.classList.contains('show')) {
            if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                toggleMobileMenu();
            }
        }
    });
    
    // Initialize functions
    setActiveNavLink();
    initSmoothScrolling();
    initScrollAnimations();
    animateStats();
    
    // Handle window resize
    window.addEventListener('resize', debounce(() => {
        // Close mobile menu on resize to desktop
        if (window.innerWidth >= 768 && mobileMenu.classList.contains('show')) {
            toggleMobileMenu();
        }
    }, 250));
});

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
});

// Global unhandled promise rejection handler
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled promise rejection:', e.reason);
    e.preventDefault();
});

// Export for other modules
window.KCAApp = {
    toggleMobileMenu,
    setActiveNavLink,
    showLoadingState,
    hideLoadingState,
    showError,
    Storage,
    formatDate,
    formatTime,
    debounce
};