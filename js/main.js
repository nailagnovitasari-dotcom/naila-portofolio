/**
 * main.js - Global interactions
 * Handles: mobile nav close behavior, typing animation, scroll reveal,
 * smooth scrolling with accessibility/reduced-motion support, and basic form validation.
 * All listeners are guarded to avoid duplicate binding and missing elements.
 */
(function initMain() {
  const reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const prefersReduced = () => !!(reduceMotion && reduceMotion.matches);

  function initMobileNav() {
    const nav = document.getElementById('primary-nav');
    const toggler = document.querySelector('.navbar-toggler');
    if (!nav) return;

    nav.querySelectorAll('a.nav-link[href^="#"]').forEach((link) => {
      if (link.dataset.navBound) return;
      link.dataset.navBound = 'true';
      link.addEventListener('click', () => {
        if (!toggler || window.getComputedStyle(toggler).display === 'none') return;
        if (typeof bootstrap !== 'undefined' && bootstrap.Collapse) {
          bootstrap.Collapse.getOrCreateInstance(nav, { toggle: false }).hide();
        } else {
          nav.classList.remove('show');
          toggler.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  function initTyping() {
    const container = document.querySelector('.hero-visual-meta');
    if (!container || container.dataset.typingBound) return;
    container.dataset.typingBound = 'true';
    const target = container.querySelector('.typing-text') || container;
    const phrases = ['Aspiring Web Developer', 'Frontend Explorer', 'Lifelong Learner'];
    const finalText = phrases[0];
    if (prefersReduced()) {
      target.textContent = finalText;
      container.classList.remove('typing-active');
      return;
    }

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer = null;

    container.classList.add('typing-active');
    container.setAttribute('aria-label', finalText);

    const tick = () => {
      const phrase = phrases[phraseIndex];
      if (!deleting) {
        charIndex += 1;
        target.textContent = phrase.slice(0, charIndex);
        if (charIndex === phrase.length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
        timer = setTimeout(tick, 80);
      } else {
        charIndex -= 1;
        target.textContent = phrase.slice(0, Math.max(0, charIndex));
        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          timer = setTimeout(tick, 80);
          return;
        }
        timer = setTimeout(tick, 40);
      }
    };

    target.textContent = '';
    tick();

    if (reduceMotion) {
      const onChange = (e) => {
        if (e.matches) {
          clearTimeout(timer);
          container.classList.remove('typing-active');
          target.textContent = finalText;
        }
      };
      if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', onChange);
      else if (reduceMotion.addListener) reduceMotion.addListener(onChange);
    }
  }

  function initActiveNav() {
    const links = Array.from(document.querySelectorAll('.navbar-nav .nav-link[href^="#"]'));
    if (!links.length) return;

    const items = links
      .map((link) => ({ link, section: document.querySelector(link.getAttribute('href')) }))
      .filter((item) => item.section);
    if (!items.length) return;

    const setActive = (id) => {
      items.forEach(({ link, section }) => {
        const isActive = section.id === id;
        link.classList.toggle('active', isActive);
        if (isActive) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      });
    };

    const update = () => {
      const header = document.querySelector('.site-header');
      const marker = (header ? header.offsetHeight : 0) + 24;
      let current = items[0];

      items.forEach((item) => {
        if (item.section.getBoundingClientRect().top <= marker) current = item;
      });

      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (atBottom) current = items[items.length - 1];

      setActive(current.section.id);
    };

    let frame = null;
    const schedule = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        update();
      });
    };

    if (!document.documentElement.dataset.activeNavBound) {
      document.documentElement.dataset.activeNavBound = 'true';
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
    }

    update();
  }

  function initScrollReveal() {
    const candidates = document.querySelectorAll(
      '.hero-content, .hero-visual, .about-figure, .about-content, .education-block, .skill-group-card, .project-card, .contact-card, .contact-lead'
    );
    const items = Array.from(candidates).filter((el) => !el.dataset.revealBound);
    if (!items.length) return;

    items.forEach((el, i) => {
      el.dataset.revealBound = 'true';
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', `${(i % 4) * 80}ms`);
    });

    if (prefersReduced() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    items.forEach((el) => observer.observe(el));
  }

  function bindRevealRefresh() {
    if (document.documentElement.dataset.revealRefreshBound) return;
    document.documentElement.dataset.revealRefreshBound = 'true';
    document.addEventListener('projects:rendered', initScrollReveal);
  }

  function initSmoothScroll() {
    if (document.documentElement.dataset.smoothBound) return;
    document.documentElement.dataset.smoothBound = 'true';
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const behavior = prefersReduced() ? 'auto' : 'smooth';
      target.scrollIntoView({ behavior, block: 'start' });
      history.pushState(null, '', href);
      if (target.tabIndex < 0) target.tabIndex = -1;
      target.focus({ preventScroll: true });
    });
  }

  function initFormValidation() {
    const forms = document.querySelectorAll('form[data-validate]');
    forms.forEach((form) => {
      if (form.dataset.validationBound) return;
      form.dataset.validationBound = 'true';
      form.setAttribute('novalidate', '');

      const showError = (field, message) => {
        const container = field.closest('.form-field, .mb-3, div') || field.parentElement;
        let error = container.querySelector('.field-error');
        if (!error) {
          error = document.createElement('p');
          error.className = 'field-error';
          error.setAttribute('role', 'status');
          container.appendChild(error);
        }
        error.textContent = message;
        field.setAttribute('aria-invalid', 'true');
      };

      const clearError = (field) => {
        const container = field.closest('.form-field, .mb-3, div') || field.parentElement;
        const error = container.querySelector('.field-error');
        if (error) error.textContent = '';
        field.removeAttribute('aria-invalid');
      };

      const validateField = (field) => {
        clearError(field);
        const value = field.value.trim();
        if (field.hasAttribute('required') && !value) {
          showError(field, 'This field is required.');
          return false;
        }
        if (value && field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          showError(field, 'Please enter a valid email address.');
          return false;
        }
        if (value && field.minLength > 0 && value.length < field.minLength) {
          showError(field, `Please enter at least ${field.minLength} characters.`);
          return false;
        }
        return true;
      };

      form.addEventListener('submit', (e) => {
        const fields = Array.from(form.querySelectorAll('input, textarea, select')).filter((f) => !f.disabled && f.type !== 'submit' && f.type !== 'button');
        let firstInvalid = null;
        let valid = true;
        fields.forEach((field) => {
          if (!validateField(field)) {
            valid = false;
            if (!firstInvalid) firstInvalid = field;
          }
        });
        if (!valid) {
          e.preventDefault();
          if (firstInvalid) firstInvalid.focus();
        }
      });

      form.addEventListener('input', (e) => {
        if (e.target.matches('input, textarea, select')) validateField(e.target);
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initActiveNav();
    initTyping();
    bindRevealRefresh();
    initScrollReveal();
    initSmoothScroll();
    initFormValidation();
  });
})();
