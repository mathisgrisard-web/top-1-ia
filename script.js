/* ============================================
   NAV — mobile toggle
   ============================================ */

const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav__links a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ============================================
   SCROLL REVEAL
   ============================================ */

const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => {
  // Only hide elements below the fold; let above-fold ones appear immediately
  const r = el.getBoundingClientRect();
  if (r.top >= window.innerHeight * 0.92) {
    revealObs.observe(el);
  } else {
    el.classList.add('visible');
  }
});

// Re-check on scroll
window.addEventListener('scroll', () => {
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) {
      el.classList.add('visible');
    }
  });
}, { passive: true });

/* ============================================
   FAQ — accordion
   ============================================ */

document.querySelectorAll('.faq-item__q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item   = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    document.querySelectorAll('.faq-item.open').forEach(i => {
      i.classList.remove('open');
      i.querySelector('.faq-item__icon').textContent = '+';
    });

    if (!isOpen) {
      item.classList.add('open');
      item.querySelector('.faq-item__icon').textContent = '−';
    }
  });
});

/* ============================================
   SMOOTH SCROLL — anchor links
   ============================================ */

const navEl = document.getElementById('nav');

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navEl.offsetHeight + 16;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' });
  });
});
