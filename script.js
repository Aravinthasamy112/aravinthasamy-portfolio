/**
 * ARAVINTHASAMY A - PERSONAL PORTFOLIO INTERACTIVITY
 * Modular Vanilla JavaScript Implementation
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. PRELOADER ENGINE
     ========================================================================== */
  const initPreloader = () => {
    const preloader = document.getElementById('preloader');
    const progressBar = document.getElementById('preloader-progress');
    
    if (!preloader) return;

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 20) + 10;
      if (progressBar) progressBar.style.width = `${Math.min(progress, 100)}%`;

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          preloader.classList.add('fade-out');
        }, 200);
      }
    }, 40);
  };

  /* ==========================================================================
     2. THEME SWITCHER SYSTEM (DARK / LIGHT MODE)
     ========================================================================== */
  const initThemeSwitcher = () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Retrieve saved theme or system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'dark'); // Default to dark theme
    htmlElement.setAttribute('data-theme', initialTheme);

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
      });
    }
  };

  /* ==========================================================================
     3. STICKY NAVBAR & MOBILE HAMBURGER MENU
     ========================================================================== */
  const initNavigation = () => {
    const header = document.getElementById('site-header');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll header state
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        header?.classList.add('scrolled');
      } else {
        header?.classList.remove('scrolled');
      }
    });

    // Mobile menu toggle
    if (hamburgerBtn && navMenu) {
      hamburgerBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.contains('open');
        if (isOpen) {
          navMenu.classList.remove('open');
          hamburgerBtn.setAttribute('aria-expanded', 'false');
        } else {
          navMenu.classList.add('open');
          hamburgerBtn.setAttribute('aria-expanded', 'true');
        }
      });

      // Close menu on nav link click
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('open');
          hamburgerBtn.setAttribute('aria-expanded', 'false');
        });
      });

      // Close menu on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          hamburgerBtn.setAttribute('aria-expanded', 'false');
          hamburgerBtn.focus();
        }
      });
    }
  };

  /* ==========================================================================
     4. HERO ROTATING TYPING EFFECT
     ========================================================================== */
  const initTypingEffect = () => {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    const phrases = [
      "Artificial Intelligence & Data Science Student"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    const type = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40;
      } else {
        typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 80;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2200; // Pause at full text
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 400; // Pause before typing next phrase
      }

      setTimeout(type, typeSpeed);
    };

    type();
  };

  /* ==========================================================================
     5. SCROLL REVEAL & ACTIVE SECTION HIGHLIGHT
     ========================================================================== */
  const initScrollEffects = () => {
    // Reveal animation observer
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(el => revealObserver.observe(el));

    // Active nav link scroll spy
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(section => navObserver.observe(section));
  };

  /* ==========================================================================
     6. MOUSE GLOW & 3D TILT EFFECT
     ========================================================================== */
  const initVisualEffects = () => {
    const mouseGlow = document.getElementById('mouse-glow');
    const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (mouseGlow && !isTouchDevice && !prefersReducedMotion) {
      let mouseX = 0, mouseY = 0;
      let glowX = 0, glowY = 0;

      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      });

      const updateGlow = () => {
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;
        mouseGlow.style.left = `${glowX}px`;
        mouseGlow.style.top = `${glowY}px`;
        requestAnimationFrame(updateGlow);
      };

      requestAnimationFrame(updateGlow);
    } else if (mouseGlow) {
      mouseGlow.style.display = 'none';
    }

    // 3D Card Tilt
    if (!isTouchDevice && !prefersReducedMotion) {
      const cards = document.querySelectorAll('.glass-card');
      cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;

          const rotateX = ((y - centerY) / centerY) * -4;
          const rotateY = ((x - centerX) / centerX) * 4;

          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', () => {
          card.style.transform = 'none';
        });
      });
    }
  };

  /* ==========================================================================
     7. ACCESSIBLE MODALS (PROJECT & CERTIFICATE)
     ========================================================================== */
  const initModals = () => {
    // Project Data Definition
    const projectsData = {
      'code-pulse': {
        title: 'Code Pulse',
        subtitle: 'Software Project Health Analyzer',
        category: 'Desktop Application',
        tech: ['Python', 'CustomTkinter', 'AST', 'Matplotlib', 'ReportLab'],
        description: 'Developed a read-only desktop application to analyze software projects without executing source code. Built with a modular architecture to perform automated static inspection, structural analysis, and maintainability metrics evaluation.',
        features: [
          'Automated code quality & project structure analysis',
          'Duplicate-file detection using SHA-256 hashing',
          'Python AST (Abstract Syntax Tree) static code evaluation',
          'Project health scoring engine & dashboard UI',
          'Software structure, cleanliness, and maintainability scoring',
          'Professional PDF report generation containing health scores, statistics, charts, summaries, and recommendations'
        ]
      },
      'smart-pdf': {
        title: 'Smart PDF Organizer',
        subtitle: 'Scanning & Organization System',
        category: 'Desktop Tool',
        tech: ['Python', 'Tkinter', 'SQLite', 'pypdf', 'openpyxl'],
        description: 'Developed a Python-based desktop application for scanning, organizing, and managing PDF files efficiently. Designed for high-speed file operations, metadata extraction, and structured database record keeping.',
        features: [
          'Recursive folder scanning & automated PDF indexing',
          'PDF metadata extraction & page statistics',
          'SHA-256 duplicate file detection algorithm',
          'SQLite database integration for local scan history storage',
          'CSV and Excel report exports using openpyxl',
          'Tkinter GUI with real-time progress bar tracking and application logging'
        ]
      }
    };

    // Modal elements
    const projectModal = document.getElementById('project-modal');
    const certModal = document.getElementById('certificate-modal');
    const closeProjectBtn = document.getElementById('close-project-modal');
    const closeCertBtn = document.getElementById('close-cert-modal');

    // Helper functions
    const openModal = (modal) => {
      modal.classList.add('active');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeModal = (modal) => {
      modal.classList.remove('active');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    // Project Details Modal Trigger
    document.querySelectorAll('.open-project-modal').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const projectKey = btn.getAttribute('data-project');
        const data = projectsData[projectKey];

        if (data && projectModal) {
          document.getElementById('modal-project-title').textContent = data.title;
          document.getElementById('modal-project-subtitle').textContent = data.subtitle;
          document.getElementById('modal-project-category').textContent = data.category;
          document.getElementById('modal-project-description').textContent = data.description;

          // Tech stack tags
          const techContainer = document.getElementById('modal-project-tech');
          techContainer.innerHTML = data.tech.map(t => `<span class="tech-badge">${t}</span>`).join('');

          // Features list
          const featuresContainer = document.getElementById('modal-project-features');
          featuresContainer.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');

          openModal(projectModal);
        }
      });
    });

    // Certificate Viewer Modal Trigger
    const certificateImages = {
      'Data Analytics': 'assets/certificates/data-analytics.jpg',
      'Machine Learning': 'assets/certificates/machine-learning.jpg',
      'Data Science': 'assets/certificates/data-science.jpg',
      'Microsoft Advanced Excel': 'assets/certificates/microsoft-advanced-excel.jpg',
      'Generative AI & RAG': 'assets/certificates/generative-ai-rag.jpg',
      'Data Science & Analytics': 'assets/certificates/data-science-analytics.jpg',
      'Excel Dashboard Creation': 'assets/certificates/excel-dashboard-creation.jpg',
      'Power BI Dashboard Creation': 'assets/certificates/power-bi-dashboard-creation.jpg',
      'MongoDB Basics': 'assets/certificates/mongodb-basics.jpg',
      'Full Stack Development in Python': 'assets/certificates/full-stack-development-python.jpg',
      'Cyber Security Awareness and Security Measures': 'assets/certificates/cyber-security.jpg',
      'IoT Network Specialist': 'assets/certificates/iot-network-specialist.jpg',
      'AI Through the Lens of Tamil': 'assets/certificates/ai-through-tamil.jpg'
    };

    document.querySelectorAll('.view-cert-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const certTitle = btn.getAttribute('data-cert-title');
        if (certModal) {
          document.getElementById('modal-cert-title').textContent = certTitle || 'Certification';
          const certImage = document.getElementById('modal-cert-image');
          const imagePath = certificateImages[certTitle];
          if (certImage && imagePath) {
            certImage.src = imagePath;
            certImage.alt = `${certTitle} certificate`;
          }
          openModal(certModal);
        }
      });
    });

    // Close buttons
    if (closeProjectBtn && projectModal) closeProjectBtn.addEventListener('click', () => closeModal(projectModal));
    if (closeCertBtn && certModal) closeCertBtn.addEventListener('click', () => closeModal(certModal));

    // Click outside overlay to close
    [projectModal, certModal].forEach(modal => {
      if (modal) {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) closeModal(modal);
        });
      }
    });

    // ESC key close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (projectModal?.classList.contains('active')) closeModal(projectModal);
        if (certModal?.classList.contains('active')) closeModal(certModal);
      }
    });
  };

  /* ==========================================================================
     8. BACK TO TOP BUTTON & DYNAMIC YEAR
     ========================================================================== */
  const initUtilities = () => {
    // Back to top
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      });

      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Dynamic Copyright Year
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear();
    }
  };

  /* ==========================================================================
     9. CONTACT FORM VALIDATION & FEEDBACK
     ========================================================================== */
  const initContactForm = () => {
    const form = document.getElementById('contact-form');
    const statusBox = document.getElementById('form-status');

    if (!form || !statusBox) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;
      const inputs = form.querySelectorAll('.form-input, .form-textarea');

      inputs.forEach(input => {
        const group = input.closest('.form-group');
        if (!input.value.trim()) {
          group?.classList.add('has-error');
          isValid = false;
        } else {
          group?.classList.remove('has-error');
        }

        // Email regex check
        if (input.type === 'email' && input.value.trim()) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(input.value.trim())) {
            group?.classList.add('has-error');
            isValid = false;
          }
        }
      });

      if (isValid) {
        statusBox.className = 'form-status success';
        statusBox.textContent = 'Thank you! Your message has been prepared. (Note: As a static site, please email directly at aravinthasamy2006as@gmail.com for instant delivery).';
        form.reset();
      } else {
        statusBox.className = 'form-status info';
        statusBox.textContent = 'Please fill out all required fields correctly before submitting.';
      }
    });
  };

  /* ==========================================================================
     INITIALIZE ALL MODULES
     ========================================================================== */
  initPreloader();
  initThemeSwitcher();
  initNavigation();
  initTypingEffect();
  initScrollEffects();
  initVisualEffects();
  initModals();
  initUtilities();
  initContactForm();
});
