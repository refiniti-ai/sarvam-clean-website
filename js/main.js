/* ============================================
   SARVAM CLEAN - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
  
  // ============================================
  // Header Scroll Effect
  // ============================================
  const header = document.querySelector('.header');
  
  function handleScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Check on load
  
  // ============================================
  // Mobile Navigation Toggle
  // ============================================
  const navToggle = document.querySelector('.nav__toggle');
  const navList = document.querySelector('.nav__list');
  const navClose = document.querySelector('.nav__close');
  
  function closeNav() {
    navList.classList.remove('active');
    navToggle.classList.remove('active');
    document.body.classList.remove('nav-open');
  }
  
  if (navToggle && navList) {
    navToggle.addEventListener('click', function() {
      navList.classList.toggle('active');
      navToggle.classList.toggle('active');
      document.body.classList.toggle('nav-open');
    });
    
    // Close button handler
    if (navClose) {
      navClose.addEventListener('click', closeNav);
    }
    
    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav__link');
    navLinks.forEach(link => {
      link.addEventListener('click', closeNav);
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
      if (!navToggle.contains(e.target) && !navList.contains(e.target)) {
        closeNav();
      }
    });
  }
  
  // ============================================
  // Fade-in Animation on Scroll
  // ============================================
  const fadeElements = document.querySelectorAll('.fade-in');
  
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  fadeElements.forEach(element => {
    fadeObserver.observe(element);
  });
  
  // ============================================
  // Active Navigation Link
  // ============================================
  function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav__link');
    
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === currentPage || 
          (currentPage === '' && href === 'index.html') ||
          (currentPage === 'index.html' && href === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }
  
  setActiveNavLink();
  
  // ============================================
  // Smooth Scroll for Anchor Links
  // ============================================
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // ============================================
  // Contact Form Handling
  // ============================================
  const contactForm = document.querySelector('.contact-form form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const data = Object.fromEntries(formData);
      
      // Basic validation
      let isValid = true;
      const requiredFields = ['name', 'email', 'phone', 'clean-type', 'property-type'];
      
      requiredFields.forEach(field => {
        const input = this.querySelector(`[name="${field}"]`);
        if (input && !input.value.trim()) {
          isValid = false;
          input.style.borderColor = '#ff6b6b';
        } else if (input) {
          input.style.borderColor = '';
        }
      });
      
      if (!isValid) {
        alert('Please fill in all required fields.');
        return;
      }
      
      // Email validation
      const emailInput = this.querySelector('[name="email"]');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailInput && !emailRegex.test(emailInput.value)) {
        emailInput.style.borderColor = '#ff6b6b';
        alert('Please enter a valid email address.');
        return;
      }
      
      // Phone validation (basic)
      const phoneInput = this.querySelector('[name="phone"]');
      const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
      if (phoneInput && !phoneRegex.test(phoneInput.value)) {
        phoneInput.style.borderColor = '#ff6b6b';
        alert('Please enter a valid phone number.');
        return;
      }
      
      // Success message (in real implementation, send to server)
      console.log('Form submitted:', data);
      alert('Thank you for your inquiry! We will contact you within 24 hours.');
      this.reset();
    });
    
    // Clear error styling on input
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    formInputs.forEach(input => {
      input.addEventListener('focus', function() {
        this.style.borderColor = '';
      });
    });
  }
  
  // ============================================
  // Video Player Functionality
  // ============================================
  const videoPlayers = document.querySelectorAll('.video__player');
  
  videoPlayers.forEach(player => {
    const playBtn = player.querySelector('.video__play-btn');
    const video = player.querySelector('video');
    
    if (playBtn && video) {
      playBtn.addEventListener('click', function() {
        if (video.paused) {
          video.play();
          playBtn.style.display = 'none';
        }
      });
      
      video.addEventListener('pause', function() {
        playBtn.style.display = 'flex';
      });
      
      video.addEventListener('ended', function() {
        playBtn.style.display = 'flex';
      });
    }
  });
  
  // ============================================
  // Parallax Effect for Hero
  // ============================================
  const heroBackground = document.querySelector('.hero__background');
  
  if (heroBackground) {
    window.addEventListener('scroll', function() {
      const scrolled = window.scrollY;
      heroBackground.style.transform = `translateY(${scrolled * 0.3}px)`;
    });
  }
  
  // ============================================
  // Counter Animation
  // ============================================
  function animateCounter(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, 30);
  }
  
  const counters = document.querySelectorAll('[data-counter]');
  
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.counter);
          animateCounter(entry.target, target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => counterObserver.observe(counter));
  }
  
  // ============================================
  // Typing Effect for Hero Title (optional)
  // ============================================
  const typingElement = document.querySelector('[data-typing]');
  
  if (typingElement) {
    const text = typingElement.textContent;
    typingElement.textContent = '';
    let i = 0;
    
    function typeWriter() {
      if (i < text.length) {
        typingElement.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    }
    
    setTimeout(typeWriter, 500);
  }
  
  // ============================================
  // Lazy Loading Images
  // ============================================
  const lazyImages = document.querySelectorAll('img[data-src]');
  
  if (lazyImages.length > 0) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '100px' });
    
    lazyImages.forEach(img => imageObserver.observe(img));
  }
  
});

// ============================================
// Utility Functions
// ============================================

// Debounce function for scroll events
function debounce(func, wait = 20) {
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

// Throttle function
function throttle(func, limit = 100) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

