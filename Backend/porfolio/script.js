/* ==========================================================================
   TABASIYA A — Portfolio Interactive JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const progressBar = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');
  const yearEl = document.getElementById('current-year');

  /* Dynamic copyright year */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* Scroll-based header, progress bar, and back-to-top */
  const handleScroll = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    if (header) {
      header.classList.toggle('scrolled', scrollY > 30);
    }

    if (progressBar && docHeight > 0) {
      const pct = Math.min(100, Math.max(0, (scrollY / docHeight) * 100));
      progressBar.style.width = `${pct}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 320);
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* Mobile navigation toggle */
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      const icon = navToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-bars', !isOpen);
        icon.classList.toggle('fa-xmark', isOpen);
      }
    });

    /* Close mobile menu when clicking a link */
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        const icon = navToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      });
    });

    /* Close menu on Escape key */
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        const icon = navToggle.querySelector('i');
        if (icon) {
          icon.classList.add('fa-bars');
          icon.classList.remove('fa-xmark');
        }
      }
    });
  }

  /* Back to top smooth scroll */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* Intersection Observer for reveal animations */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('revealed'));
  }

  /* Project category filter (Projects page) */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');

  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        projectCards.forEach((card) => {
          const cat = card.dataset.category;
          const show = filter === 'all' || cat === filter;
          card.classList.toggle('hidden', !show);
          if (show) {
            card.classList.add('revealed');
          }
        });
      });
    });
  }

  /* Project Detail Modal (strictly verified project information) */
  const projectDetails = {
    hospital: {
      title: 'Hospital Management System – Blood Donation & Patient Record Management',
      category: 'Full-Stack Web Application',
      image: 'assets/images/project-hospital.jpg',
      alt: 'Hospital Management System blood donation and patient record management visual',
      description:
        'A web application developed to manage patient and blood donation records using Python (Core), Django, SQLite, and Django ORM. Built with full CRUD operations to create, view, edit, update, and delete patient records including blood group and donation status.',
      tags: ['Python (Core)', 'Django', 'SQLite', 'Django ORM', 'CRUD Operations'],
      highlights: [
        'Manage patient records and blood donation entries',
        'Track blood group information and donation status',
        'Complete CRUD operations: create, view, edit, update, and delete',
        'Database persistence powered by SQLite and Django ORM'
      ]
    },
    food: {
      title: 'Food Donation App',
      category: 'Front-End Web Application',
      image: 'assets/images/project-food.jpg',
      alt: 'Food Donation App visual illustration connecting donors with people in need',
      description:
        'A front-end food donation application designed and developed to connect food donors with people in need and support community food donation efforts.',
      tags: ['HTML', 'CSS', 'Tailwind CSS', 'JavaScript'],
      highlights: [
        'Connects food donors with people in need',
        'Supports food donation efforts through a clean front-end interface',
        'Built with HTML, CSS, Tailwind CSS, and JavaScript'
      ]
    },
    futureit: {
      title: 'Future of IT – 3 Years and 5 Years Analysis Website',
      category: 'Front-End Analysis Website',
      image: 'assets/images/project-future-it.jpg',
      alt: 'Future of IT 3-year and 5-year analysis website visual illustration',
      description:
        'A front-end website analyzing possible developments in the IT industry over the next three years and five years.',
      tags: ['Front-End Website', '3-Year Analysis', '5-Year Analysis'],
      highlights: [
        'Focuses on possible IT industry developments after three years',
        'Explores longer-term possibilities over a five-year horizon',
        'Presented as a dedicated front-end analysis website'
      ]
    },
    es6: {
      title: 'Master ES6 JavaScript – One Challenge at a Time',
      category: 'Frontend Development',
      image: 'assets/images/project-es6.jpg',
      alt: 'Master ES6 JavaScript interactive quiz and coding challenge visual',
      description:
        'An interactive JavaScript quiz and coding challenge project designed to improve JavaScript knowledge through one challenge at a time.',
      tags: ['HTML', 'CSS', 'JavaScript (ES6)'],
      highlights: [
        'Interactive JavaScript quiz and coding challenge format',
        'Designed to improve JavaScript knowledge through one challenge at a time',
        'Built with HTML, CSS, and JavaScript (ES6)'
      ]
    },
    learningai: {
      title: 'Learning Daily with AI',
      category: 'Frontend Development',
      image: 'assets/images/project-ai.jpg',
      alt: 'Learning Daily with AI educational frontend website visual',
      description:
        'My first frontend project, developed to introduce and explain Artificial Intelligence concepts in a simple and easy-to-understand way.',
      tags: ['HTML', 'CSS', 'Tailwind CSS'],
      highlights: [
        'Types of Artificial Intelligence',
        'Machine Learning',
        'Computer Vision',
        'Real-World Applications of AI'
      ]
    }
  };

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-image');
  const modalCat = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalTags = document.getElementById('modal-tags');
  const modalHighlights = document.getElementById('modal-highlights-list');

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-project-modal]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (!modal) return;
      const key = trigger.dataset.projectModal;
      const data = projectDetails[key];
      if (!data) return;

      modalImg.src = data.image;
      modalImg.alt = data.alt;
      modalCat.textContent = data.category;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.description;
      modalTags.innerHTML = data.tags
        .map((tag) => `<span class="tech-tag">${tag}</span>`)
        .join('');
      modalHighlights.innerHTML = data.highlights
        .map((item) => `<li><i class="fa-solid fa-circle-check"></i><span>${item}</span></li>`)
        .join('');

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (modalClose) modalClose.focus();
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });

  /* Contact Form Handler (opens user's default mail client to tabasiya169@gmail.com) */
  const contactForm = document.getElementById('contact-form');
  const feedbackEl = document.getElementById('form-feedback');

  if (contactForm && feedbackEl) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('#sender-name').value.trim();
      const email = contactForm.querySelector('#sender-email').value.trim();
      const subject = contactForm.querySelector('#sender-subject').value.trim();
      const message = contactForm.querySelector('#sender-message').value.trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        feedbackEl.className = 'form-feedback show error';
        feedbackEl.textContent = 'Please fill in your name, email address, and message before sending.';
        return;
      }

      if (!emailRegex.test(email)) {
        feedbackEl.className = 'form-feedback show error';
        feedbackEl.textContent = 'Please enter a valid email address.';
        return;
      }

      const mailSubject = encodeURIComponent(subject || `Portfolio Inquiry from ${name}`);
      const mailBody = encodeURIComponent(
        `Hello Tabasiya,\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`
      );
      const mailtoLink = `mailto:tabasiya169@gmail.com?subject=${mailSubject}&body=${mailBody}`;

      feedbackEl.className = 'form-feedback show success';
      feedbackEl.innerHTML =
        'Your email client is opening with your message addressed to <strong>tabasiya169@gmail.com</strong>. You can also click directly on the email card to reach out.';

      window.location.href = mailtoLink;
      contactForm.reset();
    });
  }
});
