// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupCartFunctionality();
    setupSearchFunctionality();
    setupSmoothScrolling();
    setupHoverEffects();
    setupMobileResponsive();
    setupAnimations();
}

// Cart Functionality
function setupCartFunctionality() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCountElement = document.querySelector('.cart-count');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            addToCart(this, cartCountElement);
        });
    });
}

function addToCart(button, cartCountElement) {
    // Get current cart count
    let currentCount = parseInt(cartCountElement.textContent);
    
    // Increment cart count
    cartCountElement.textContent = currentCount + 1;
    
    // Add visual feedback
    const originalBg = button.style.background;
    const originalText = button.textContent;
    
    button.style.background = '#28a745';
    button.textContent = 'Added!';
    button.style.transform = 'scale(0.95)';
    
    // Add cart count animation
    cartCountElement.style.transform = 'scale(1.3)';
    cartCountElement.style.transition = 'transform 0.3s ease';
    
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
    }, 200);
    
    // Reset button after 1 second
    setTimeout(() => {
        button.style.background = 'linear-gradient(135deg, #ff9500 0%, #ff6b00 100%)';
        button.textContent = originalText;
        button.style.transform = 'scale(1)';
    }, 1000);
    
    // Show notification
    showNotification('Product added to cart!');
}

// Search Functionality
function setupSearchFunctionality() {
    const searchInput = document.querySelector('.search-input');
    const searchButton = document.querySelector('.search-btn');
    
    // Search on Enter key
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            performSearch(this.value.trim());
        }
    });
    
    // Search on button click
    searchButton.addEventListener('click', function(e) {
        e.preventDefault();
        const query = searchInput.value.trim();
        performSearch(query);
    });
    
    // Search suggestions (simple implementation)
    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        if (query.length > 2) {
            // Simple search highlighting
            highlightSearchResults(query);
        }
    });
}

function performSearch(query) {
    if (query) {
        showNotification(`Searching for: "${query}"`);
        // In a real app, this would make an API call
        console.log('Search query:', query);
        
        // Scroll to products section
        document.querySelector('#products').scrollIntoView({
            behavior: 'smooth'
        });
    }
}

function highlightSearchResults(query) {
    const productTitles = document.querySelectorAll('.product-title');
    productTitles.forEach(title => {
        const text = title.textContent.toLowerCase();
        const card = title.closest('.product-card');
        
        if (text.includes(query)) {
            card.style.border = '2px solid #ff9500';
            card.style.transform = 'scale(1.02)';
        } else {
            card.style.border = 'none';
            card.style.transform = 'scale(1)';
        }
    });
}

// Smooth Scrolling
function setupSmoothScrolling() {
    const ctaButton = document.querySelector('.cta-button');
    
    ctaButton.addEventListener('click', function(e) {
        e.preventDefault();
        const targetSection = document.querySelector(this.getAttribute('href'));
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// Hover Effects
function setupHoverEffects() {
    const cards = document.querySelectorAll('.category-card, .product-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Mobile Responsive
function setupMobileResponsive() {
    function checkScreenSize() {
        const isMobile = window.innerWidth <= 768;
        document.body.classList.toggle('mobile', isMobile);
        
        // Adjust navigation for mobile
        const navContainer = document.querySelector('.nav-container');
        if (isMobile) {
            navContainer.style.justifyContent = 'flex-start';
            navContainer.style.overflowX = 'auto';
        } else {
            navContainer.style.justifyContent = 'center';
            navContainer.style.overflowX = 'visible';
        }
    }
    
    window.addEventListener('resize', checkScreenSize);
    checkScreenSize();
}

// Animations
function setupAnimations() {
    // Intersection Observer for fade-in animations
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
    
    // Observe all cards
    const animatedElements = document.querySelectorAll('.category-card, .product-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Notification System
function showNotification(message) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #28a745, #20c997);
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Navigation Link Active States
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
            
            // If it's a category link, filter products
            const category = this.textContent.toLowerCase();
            if (category !== 'all categories' && category !== "today's deals") {
                filterProductsByCategory(category);
            }
        });
    });
}

// Simple product filtering
function filterProductsByCategory(category) {
    const products = document.querySelectorAll('.product-card');
    const productTitles = document.querySelectorAll('.product-title');
    
    products.forEach((product, index) => {
        const title = productTitles[index].textContent.toLowerCase();
        const shouldShow = title.includes(category) || 
                          (category === 'electronics' && (title.includes('headphones') || title.includes('watch') || title.includes('speaker'))) ||
                          (category === 'fashion' && (title.includes('shoes') || title.includes('sunglasses'))) ||
                          (category === 'home & kitchen' && title.includes('coffee'));
        
        product.style.display = shouldShow ? 'block' : 'none';
        
        if (shouldShow) {
            product.style.animation = 'fadeInUp 0.6s ease';
        }
    });
    
    showNotification(`Filtered products by: ${category}`);
}
    