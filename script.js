document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to product cards
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const buyBtn = this.querySelector('.buy-btn');
            buyBtn.style.transform = 'translateY(-5px)';
            buyBtn.style.boxShadow = '0 5px 15px rgba(0, 247, 255, 0.5)';
        });
        
        card.addEventListener('mouseleave', function() {
            const buyBtn = this.querySelector('.buy-btn');
            buyBtn.style.transform = 'translateY(0)';
            buyBtn.style.boxShadow = 'none';
        });
    });
    
    // Add click event to buy buttons
    const buyButtons = document.querySelectorAll('.buy-btn');
    const cartCount = document.querySelector('.cart-count');
    let count = 0;
    
    buyButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            count++;
            cartCount.textContent = count;
            
            // Add animation to cart icon
            const cartBtn = document.querySelector('.cart-btn');
            cartBtn.classList.add('animate');
            
            setTimeout(() => {
                cartBtn.classList.remove('animate');
            }, 500);
            
            // Show added to cart message
            const productTitle = this.closest('.product-card').querySelector('.product-title').textContent;
            showNotification(`تم إضافة ${productTitle} إلى السلة`);
        });
    });
    
    // Search button functionality
    const searchBtn = document.querySelector('.search-btn');
    searchBtn.addEventListener('click', function() {
        alert('سيتم تفعيل وظيفة البحث في النسخة الكاملة من الموقع');
    });
    
    // CTA button animation
    const ctaBtn = document.querySelector('.cta-btn');
    ctaBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
        this.style.boxShadow = '0 0 25px rgba(0, 247, 255, 0.8)';
    });
    
    ctaBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 0 15px rgba(0, 247, 255, 0.5)';
    });
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        if (emailInput.value) {
            showNotification('شكراً للاشتراك في نشرتنا البريدية!');
            emailInput.value = '';
        } else {
            showNotification('الرجاء إدخال بريد إلكتروني صحيح', 'error');
        }
    });
    
    // Helper function to show notifications
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Add styles for notifications
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            bottom: 20px;
            left: 20px;
            padding: 15px 25px;
            border-radius: 5px;
            color: white;
            font-weight: bold;
            transform: translateY(100px);
            opacity: 0;
            transition: all 0.3s ease;
            z-index: 10000;
        }
        
        .notification.show {
            transform: translateY(0);
            opacity: 1;
        }
        
        .notification.success {
            background: rgba(0, 200, 83, 0.9);
            border-left: 5px solid #00c853;
        }
        
        .notification.error {
            background: rgba(255, 23, 68, 0.9);
            border-left: 5px solid #ff1744;
        }
    `;
    document.head.appendChild(style);
    
    // Add scroll animation
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.product-card, .feature-card, .section-title');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial state for animation
    const animatedElements = document.querySelectorAll('.product-card, .feature-card, .section-title');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.5s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on page load
});