/* ============================================================
   SAIRAJ REAL ESTATE — Main Script
   ============================================================ */

(function () {
  'use strict';

  // ── Navbar scroll effect ──────────────────────────────────
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-menu a');

  function handleScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    // Back to top
    const backTop = document.getElementById('backTop');
    if (backTop) {
      backTop.classList.toggle('visible', window.scrollY > 400);
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });

  // ── Mobile Menu ───────────────────────────────────────────
  hamburger.addEventListener('click', function () {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ── Property Filter Pills ─────────────────────────────────
  const pills = document.querySelectorAll('.pill');
  const propertyCards = document.querySelectorAll('.property-card');
  const noResults = document.querySelector('.no-results');

  pills.forEach(pill => {
    pill.addEventListener('click', function () {
      pills.forEach(p => p.classList.remove('active'));
      this.classList.add('active');

      const filter = this.dataset.filter;
      let visible = 0;

      propertyCards.forEach(card => {
        if (filter === 'all' || card.dataset.type === filter) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.4s ease both';
          visible++;
        } else {
          card.style.display = 'none';
        }
      });

      if (noResults) {
        noResults.classList.toggle('visible', visible === 0);
      }
    });
  });

  // ── Scroll Reveal ─────────────────────────────────────────
  const reveals = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  reveals.forEach(el => revealObserver.observe(el));

  // ── Back to Top ───────────────────────────────────────────
  const backTop = document.getElementById('backTop');
  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ── Form handling (Formspree ready) ──────────────────────
  const listForm = document.getElementById('listPropertyForm');
  if (listForm) {
    listForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const btn = this.querySelector('.form-submit');
      const originalText = btn.innerHTML;
      btn.innerHTML = '⏳ Sending...';
      btn.disabled = true;

      // Simulate submission (replace with Formspree/EmailJS endpoint)
      setTimeout(() => {
        btn.innerHTML = '✅ Submitted! We\'ll call you shortly.';
        btn.style.background = 'var(--wa)';
        listForm.reset();

        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.background = '';
          btn.disabled = false;
        }, 4000);
      }, 1200);

      /* 
      // PRODUCTION: Replace setTimeout above with Formspree:
      fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: new FormData(listForm),
        headers: { 'Accept': 'application/json' }
      }).then(res => {
        if (res.ok) {
          btn.innerHTML = '✅ Submitted!';
        }
      }).catch(() => {
        btn.innerHTML = '❌ Error. Try WhatsApp instead.';
      });
      */
    });
  }

  // ── Smooth scroll for anchor links ──────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ── "Last Updated" dynamic timestamps ────────────────────
  const updateEls = document.querySelectorAll('.property-updated-time');
  const times = ['2 hours ago', '45 minutes ago', 'Just now', '3 hours ago', '1 hour ago', '30 minutes ago'];
  updateEls.forEach((el, i) => {
    el.textContent = times[i % times.length];
  });

  // ── WhatsApp tooltip show/hide on mobile tap ─────────────
  const floatWa = document.querySelector('.float-wa');
  if (floatWa) {
    floatWa.addEventListener('touchstart', function () {
      const tooltip = this.querySelector('.float-wa-tooltip');
      if (tooltip) {
        tooltip.style.opacity = '1';
        tooltip.style.transform = 'translateX(0)';
        setTimeout(() => {
          tooltip.style.opacity = '';
          tooltip.style.transform = '';
        }, 2000);
      }
    }, { passive: true });
  }

  // ── Number counter animation ──────────────────────────────
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = el.dataset.suffix
        ? Math.floor(current) + el.dataset.suffix
        : Math.floor(current);
    }, 16);
  }

  counters.forEach(el => counterObserver.observe(el));

})();
