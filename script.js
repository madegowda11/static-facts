// Parallax scrolling effect
function parallaxScroll() {
    const parallaxLayers = document.querySelectorAll('.parallax-layer');
    
    window.addEventListener('scroll', () => {
        parallaxLayers.forEach((layer) => {
            const scrollPosition = window.pageYOffset;
            const elementOffset = layer.parentElement.offsetTop;
            const distance = scrollPosition - elementOffset;
            const parallaxOffset = distance * 0.5;
            layer.style.transform = `translateY(${parallaxOffset}px)`;
        });
    });
}

// Intersection Observer for animations on scroll
function observeElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('observe-fade');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fact-section').forEach((section) => {
        observer.observe(section);
    });

    document.querySelectorAll('.timeline-item').forEach((item) => {
        observer.observe(item);
    });
}

// Scroll progress indicator
function updateScrollProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    let progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        document.body.appendChild(progressBar);
    }
    progressBar.style.width = scrollPercent + '%';
}

// Scroll to next section
function setupScrollIndicator() {
    const arrow = document.querySelector('.arrow');
    if (arrow && arrow.parentElement) {
        arrow.parentElement.addEventListener('click', () => {
            window.scrollBy({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
    }
}

// Add hover effects to images
function setupImageHovers() {
    const imagePlaceholders = document.querySelectorAll('.image-placeholder');
    
    imagePlaceholders.forEach((image) => {
        image.addEventListener('mouseenter', () => {
            image.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        image.addEventListener('mouseleave', () => {
            image.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Keyboard navigation
function setupKeyboardNavigation() {
    const sections = document.querySelectorAll('.fact-section');
    let currentSectionIndex = 0;
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (currentSectionIndex < sections.length - 1) {
                currentSectionIndex++;
                sections[currentSectionIndex].scrollIntoView({ behavior: 'smooth' });
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (currentSectionIndex > 0) {
                currentSectionIndex--;
                sections[currentSectionIndex].scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
}

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Initialize all when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Scrolling Facts Project Loaded!');
    
    parallaxScroll();
    observeElements();
    updateScrollProgress();
    setupScrollIndicator();
    setupImageHovers();
    setupKeyboardNavigation();
    
    // Throttled scroll event
    window.addEventListener('scroll', throttle(updateScrollProgress, 50));
});

// Reinitialize on load
window.addEventListener('load', () => {
    observeElements();
});