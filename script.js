// ===================================
// Valentine's Day Website JavaScript
// Created by Junaed Ahmed
// ===================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // Rotating Messages Functionality
    // ===================================
    
    const messages = document.querySelectorAll('.rotating-message');
    const dots = document.querySelectorAll('.dot');
    let currentMessageIndex = 0;
    let messageInterval;
    
    function showMessage(index) {
        // Hide all messages
        messages.forEach(msg => msg.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Show selected message
        messages[index].classList.add('active');
        dots[index].classList.add('active');
        currentMessageIndex = index;
    }
    
    function nextMessage() {
        let nextIndex = (currentMessageIndex + 1) % messages.length;
        showMessage(nextIndex);
    }
    
    // Auto-rotate messages every 5 seconds
    messageInterval = setInterval(nextMessage, 2000);
    
    // Manual dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            clearInterval(messageInterval);
            showMessage(index);
            // Restart auto-rotation after manual selection
            messageInterval = setInterval(nextMessage, 2000);
        });
    });
    
    
    // ===================================
    // Gallery Lightbox Functionality
    // ===================================
    
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.querySelector('.lightbox-image');
    const lightboxClose = document.querySelector('.lightbox-close');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imageSrc = this.getAttribute('data-image');
            lightboxImage.src = imageSrc;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });
    
    // Close lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
    
    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close on background click
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
    
    
    // ===================================
    // Personalized Name Functionality
    // ===================================
    
    const name1Input = document.getElementById('name1');
    const name2Input = document.getElementById('name2');
    const displayName1 = document.getElementById('displayName1');
    const displayName2 = document.getElementById('displayName2');
    
    // Update names in real-time
    name1Input.addEventListener('input', function() {
        const value = this.value.trim();
        displayName1.textContent = value || 'You';
    });
    
    name2Input.addEventListener('input', function() {
        const value = this.value.trim();
        displayName2.textContent = value || 'Your Love';
    });
    
    // Optional: Save names to localStorage
    name1Input.addEventListener('blur', function() {
        localStorage.setItem('valentine_name1', this.value);
    });
    
    name2Input.addEventListener('blur', function() {
        localStorage.setItem('valentine_name2', this.value);
    });
    
    // Load saved names on page load
    const savedName1 = localStorage.getItem('valentine_name1');
    const savedName2 = localStorage.getItem('valentine_name2');
    
    if (savedName1) {
        name1Input.value = savedName1;
        displayName1.textContent = savedName1;
    }
    
    if (savedName2) {
        name2Input.value = savedName2;
        displayName2.textContent = savedName2;
    }
    
    
    // ===================================
    // Love Interaction Functionality
    // ===================================
    
    // Reveal Love Message Button
    const revealBtn = document.getElementById('revealBtn');
    const revealMessage = document.getElementById('revealMessage');
    
    const loveMessages = [
        "You are the reason my heart beats with joy every single day.",
        "In your eyes, I see my forever. In your smile, I find my home.",
        "Love is not just a feeling—it's you, it's us, it's everything we are together.",
        "Every moment with you is a beautiful memory in the making.",
        "You make the ordinary extraordinary, and the impossible possible.",
        "My love for you grows stronger with each passing heartbeat.",
        "You are my today and all of my tomorrows.",
        "In a world full of chaos, you are my peace and my sanctuary."
    ];
    
    revealBtn.addEventListener('click', function() {
        const randomMessage = loveMessages[Math.floor(Math.random() * loveMessages.length)];
        revealMessage.textContent = randomMessage;
        revealMessage.classList.add('show');
        
        // Add button animation
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
    
    // I Love You Button
    const loveBtn = document.getElementById('loveBtn');
    const loveBtnTexts = [
        "I Love You 💖",
        "You Mean Everything 💕",
        "Forever Yours 💝",
        "My Heart is Yours ❤️",
        "You Complete Me 💗"
    ];
    let loveBtnIndex = 0;
    
    loveBtn.addEventListener('click', function() {
        loveBtnIndex = (loveBtnIndex + 1) % loveBtnTexts.length;
        this.textContent = loveBtnTexts[loveBtnIndex];
        
        // Add animation
        this.style.transform = 'scale(1.1)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 300);
    });
    
    // Animated Heart Click
    const heartIcon = document.getElementById('heartIcon');
    let heartClickCount = 0;
    
    heartIcon.addEventListener('click', function() {
        heartClickCount++;
        this.classList.add('clicked');
        
        // Create floating heart effect
        createFloatingHeart(this);
        
        // Remove animation class after animation completes
        setTimeout(() => {
            this.classList.remove('clicked');
        }, 600);
        
        // Change label after multiple clicks
        const heartLabel = this.querySelector('.heart-label');
        if (heartClickCount >= 5) {
            heartLabel.textContent = "You're spreading so much love! 💕";
        } else if (heartClickCount >= 3) {
            heartLabel.textContent = "Keep clicking! ❤️";
        }
    });
    
    // Create floating heart animation
    function createFloatingHeart(element) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.position = 'absolute';
        heart.style.fontSize = '2rem';
        heart.style.pointerEvents = 'none';
        heart.style.animation = 'floatUp 2s ease-out forwards';
        
        const rect = element.getBoundingClientRect();
        heart.style.left = rect.left + rect.width / 2 + 'px';
        heart.style.top = rect.top + 'px';
        
        document.body.appendChild(heart);
        
        // Remove after animation
        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
    
    // Add CSS for floating heart animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            0% {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-100px) scale(1.5);
            }
        }
    `;
    document.head.appendChild(style);
    
    
    // ===================================
    // Smooth Scroll for CTA Button
    // ===================================
    
    const ctaButton = document.querySelector('.cta-button');
    
    ctaButton.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
    
    
    // ===================================
    // Scroll Animation Observer
    // ===================================
    
    // Add fade-in animation to sections as they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections except hero
    const sections = document.querySelectorAll('section:not(.hero-section)');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(section);
    });
    
    
    // ===================================
    // Console Easter Egg
    // ===================================
    
    console.log('%c💕 Happy Valentine\'s Day! 💕', 'color: #FF69B4; font-size: 24px; font-weight: bold;');
    console.log('%cThis website was created with love by Junaed Ahmed', 'color: #DC143C; font-size: 14px;');
    console.log('%cSpread love, not code bugs! ❤️', 'color: #FFB6C1; font-size: 12px;');
    
});
