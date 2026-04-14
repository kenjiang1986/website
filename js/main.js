/**
 * GreenTomato Website - Main JavaScript
 * Handles navigation, scroll animations, and interactive features
 */

(function() {
  'use strict';

  // ==========================================================================
  // DOM Elements
  // ==========================================================================
  const navbar = document.querySelector('.navbar');
  const navbarBrand = document.querySelector('.navbar-brand');
  const navbarLinks = document.querySelectorAll('.navbar-link');
  const menuToggle = document.querySelector('.menu-toggle');
  const navbarMenu = document.querySelector('.navbar-menu');
  const scrollAnimateElements = document.querySelectorAll('.scroll-animate');

  // ==========================================================================
  // Navbar Scroll Effect
  // ==========================================================================
  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateNavbar() {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      navbar.classList.add('scrolled');
      navbarBrand.classList.add('scrolled');
      menuToggle.classList.add('scrolled');
      navbarLinks.forEach(link => link.classList.add('scrolled'));
    } else {
      navbar.classList.remove('scrolled');
      navbarBrand.classList.remove('scrolled');
      menuToggle.classList.remove('scrolled');
      navbarLinks.forEach(link => link.classList.remove('scrolled'));
    }

    lastScrollY = scrollY;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateNavbar);
      ticking = true;
    }
  }, { passive: true });

  // ==========================================================================
  // Mobile Menu Toggle
  // ==========================================================================
  if (menuToggle && navbarMenu) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.classList.toggle('active');
      navbarMenu.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      document.body.style.overflow = !isExpanded ? 'hidden' : '';
    });

    // Close menu on link click
    navbarMenu.querySelectorAll('.navbar-link, .navbar-btn').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navbarMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // ==========================================================================
  // Scroll Animations (Intersection Observer)
  // ==========================================================================
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Optionally unobserve after animation
        // scrollObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  scrollAnimateElements.forEach(el => {
    scrollObserver.observe(el);
  });

  // ==========================================================================
  // Smooth Scroll for Anchor Links
  // ==========================================================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      // Skip if it's just "#" or empty
      if (href === '#' || href === '') return;

      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();

        // Close mobile menu if open
        if (navbarMenu && navbarMenu.classList.contains('active')) {
          menuToggle.classList.remove('active');
          navbarMenu.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        }

        const navbarHeight = navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY;

        window.scrollTo({
          top: targetPosition - navbarHeight,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================================================
  // Stats Counter Animation
  // ==========================================================================
  const statValues = document.querySelectorAll('.stat-value');
  let statsAnimated = false;

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !statsAnimated) {
        animateStats();
        statsAnimated = true;
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.about-stats');
  if (statsSection) {
    statsObserver.observe(statsSection);
  }

  function animateStats() {
    statValues.forEach(stat => {
      const text = stat.textContent;
      const hasPlus = text.includes('+');
      const hasYears = text.includes('+'); // For "20+"
      const numericValue = parseInt(text.replace(/\D/g, ''));

      if (isNaN(numericValue)) return;

      const suffix = hasPlus ? '+' : '';
      let currentValue = 0;
      const increment = numericValue / 50; // 50 frames
      const duration = 2000; // 2 seconds
      const stepTime = duration / 50;

      const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= numericValue) {
          currentValue = numericValue;
          clearInterval(timer);
        }
        stat.textContent = Math.floor(currentValue) + suffix;
      }, stepTime);
    });
  }

  // ==========================================================================
  // Service Cards Hover Effect (3D tilt)
  // ==========================================================================
  const serviceCards = document.querySelectorAll('.service-card');

  serviceCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // ==========================================================================
  // Navbar Menu Close on Outside Click
  // ==========================================================================
  document.addEventListener('click', (e) => {
    if (navbarMenu && navbarMenu.classList.contains('active')) {
      if (!navbarMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        menuToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    }
  });

  // ==========================================================================
  // Active Navigation Highlight
  // ==========================================================================
  const sections = document.querySelectorAll('section[id]');

  function highlightNavigation() {
    const scrollPosition = window.scrollY + navbar.offsetHeight + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        const activeLink = navbarMenu.querySelector(`a[href="#${sectionId}"]`);
        if (activeLink) {
          navbarMenu.querySelectorAll('.navbar-link').forEach(link => {
            link.style.color = '';
          });
          activeLink.style.color = 'var(--color-primary-light)';
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNavigation, { passive: true });

  // ==========================================================================
  // Parallax Effect for Hero Background
  // ==========================================================================
  const heroBg = document.querySelector('.hero-bg');

  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroHeight = document.querySelector('.hero')?.offsetHeight || 0;

      if (scrollY < heroHeight) {
        heroBg.style.transform = `translateY(${scrollY * 0.3}px)`;
      }
    }, { passive: true });
  }

  // ==========================================================================
  // Loading Animation
  // ==========================================================================
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Trigger initial animations
    setTimeout(() => {
      scrollAnimateElements.forEach((el, index) => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          setTimeout(() => {
            el.classList.add('visible');
          }, index * 100);
        }
      });
    }, 100);
  });

  // ==========================================================================
  // Cookie Banner (Optional - for GDPR compliance)
  // ==========================================================================
  function initCookieBanner() {
    const cookieConsent = localStorage.getItem('cookieConsent');

    if (!cookieConsent) {
      // Could show cookie banner here
      // For now, we'll skip this as it's optional
    }
  }

  // ==========================================================================
  // Form Handling (Contact Form - if added)
  // ==========================================================================
  const contactForm = document.querySelector('.contact-form');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const formData = new FormData(contactForm);
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      // Show loading state
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      try {
        // Replace with actual API endpoint
        // await fetch('/api/contact', { method: 'POST', body: formData });

        // Show success message
        submitBtn.textContent = 'Message Sent!';
        submitBtn.classList.add('success');
        contactForm.reset();

        setTimeout(() => {
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
          submitBtn.classList.remove('success');
        }, 3000);
      } catch (error) {
        submitBtn.textContent = 'Error. Try again';
        submitBtn.disabled = false;

        setTimeout(() => {
          submitBtn.textContent = originalText;
        }, 3000);
      }
    });
  }

  // ==========================================================================
  // Performance: Debounce Function
  // ==========================================================================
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

  // ==========================================================================
  // Performance: Throttle Function
  // ==========================================================================
  function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  // ==========================================================================
  // Accessibility: Reduce Motion
  // ==========================================================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  if (prefersReducedMotion.matches) {
    // Disable animations for users who prefer reduced motion
    document.querySelectorAll('*').forEach(el => {
      el.style.animation = 'none';
      el.style.transition = 'none';
    });
  }

  prefersReducedMotion.addEventListener('change', (e) => {
    if (e.matches) {
      document.querySelectorAll('*').forEach(el => {
        el.style.animation = 'none';
        el.style.transition = 'none';
      });
    } else {
      document.querySelectorAll('*').forEach(el => {
        el.style.animation = '';
        el.style.transition = '';
      });
    }
  });

  // ==========================================================================
  // Console Branding (Optional)
  // ==========================================================================
  console.log('%c GreenTomato ', 'background: #2563EB; color: white; font-size: 20px; padding: 10px;');
  console.log('%c Building the future with AI-driven experiences ', 'color: #64748B; font-size: 12px;');

})();
