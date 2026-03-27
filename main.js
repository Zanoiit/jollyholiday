// =============================================
// JOLLY HOLIDAYS – Main JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // -------- NAVBAR SCROLL --------
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 80);
    });
  }

  // -------- HAMBURGER MENU --------
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      }
    });
  }

  // -------- HERO SLIDER --------
  const slides = document.querySelectorAll('.hero-slide');
  const indicators = document.querySelectorAll('.indicator');
  let currentSlide = 0;
  if (slides.length > 0) {
    function goToSlide(n) {
      slides[currentSlide].classList.remove('active');
      if (indicators[currentSlide]) indicators[currentSlide].classList.remove('active');
      currentSlide = (n + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
      if (indicators[currentSlide]) indicators[currentSlide].classList.add('active');
    }
    setInterval(() => goToSlide(currentSlide + 1), 5000);
    indicators.forEach((ind, i) => ind.addEventListener('click', () => goToSlide(i)));
  }

  // -------- SCROLL REVEAL --------
  const revealEls = document.querySelectorAll('.tour-card, .why-card, .domestic-card, .celeb-card, .testi-card, .blog-card, .gallery-3d-card, .itinerary-day, .faq-item');
  revealEls.forEach(el => el.classList.add('scroll-reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.scroll-reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 0.1}s`;
    observer.observe(el);
  });

  // -------- TESTIMONIAL SLIDER --------
  const track = document.getElementById('testiTrack');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  if (track && prevBtn && nextBtn) {
    let testiIndex = 0;
    const cards = track.querySelectorAll('.testi-card');
    const visibleCards = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
    const maxIndex = cards.length - visibleCards;

    function updateTesti() {
      const cardWidth = cards[0].offsetWidth + 24;
      track.style.transform = `translateX(-${testiIndex * cardWidth}px)`;
    }
    prevBtn.addEventListener('click', () => { testiIndex = Math.max(0, testiIndex - 1); updateTesti(); });
    nextBtn.addEventListener('click', () => { testiIndex = Math.min(maxIndex, testiIndex + 1); updateTesti(); });
    window.addEventListener('resize', updateTesti);
  }

  // -------- FAQ ACCORDION --------
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-q');
    const answer = item.querySelector('.faq-a');
    if (btn && answer) {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(i => {
          i.classList.remove('open');
          const a = i.querySelector('.faq-a');
          if (a) a.style.height = '0';
        });
        if (!isOpen) {
          item.classList.add('open');
          answer.style.height = answer.scrollHeight + 'px';
        }
      });
    }
  });

  // -------- 3D TILT EFFECT --------
  document.querySelectorAll('.gallery-3d-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateY(${x * 12}deg) rotateX(${-y * 8}deg) scale(1.04) translateZ(20px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateY(0) rotateX(0) scale(1) translateZ(0)';
    });
  });

  // -------- TOUR CARD 3D --------
  document.querySelectorAll('.tour-card, .domestic-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 4}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // -------- CTA FORM --------
  const ctaSubmit = document.querySelector('.cta-submit');
  if (ctaSubmit) {
    ctaSubmit.addEventListener('click', () => {
      const inputs = document.querySelectorAll('.cta-input');
      let valid = true;
      inputs.forEach(inp => {
        if (!inp.value.trim()) { valid = false; inp.style.borderColor = '#ff4444'; }
        else inp.style.borderColor = '';
      });
      if (valid) {
        ctaSubmit.textContent = '✓ Enquiry Sent!';
        ctaSubmit.style.background = '#2ecc71';
        setTimeout(() => {
          ctaSubmit.textContent = 'Send Enquiry';
          ctaSubmit.style.background = '';
          inputs.forEach(inp => inp.value = '');
        }, 3000);
      }
    });
  }

  // -------- SMOOTH PAGE TRANSITIONS --------
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('tel') || href.startsWith('mailto')) return;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const overlay = document.getElementById('pageTransition');
      if (overlay) {
        overlay.style.animation = 'slideIn 0.4s ease forwards';
        setTimeout(() => window.location.href = href, 400);
      } else {
        window.location.href = href;
      }
    });
  });

  // -------- FLOATING WHATSAPP --------
  const wa = document.querySelector('.whatsapp-float');
  if (wa) {
    wa.addEventListener('click', () => {
      window.open('https://wa.me/919880946746?text=Hello! I am interested in your tour packages.', '_blank');
    });
  }

  // -------- COUNTER ANIMATION --------
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.textContent);
        if (isNaN(target)) return;
        const suffix = el.textContent.replace(/[0-9]/g, '');
        let current = 0;
        const step = Math.ceil(target / 60);
        const timer = setInterval(() => {
          current = Math.min(current + step, target);
          el.textContent = current + suffix;
          if (current >= target) clearInterval(timer);
        }, 25);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  // -------- PARALLAX --------
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
      heroContent.style.opacity = 1 - scrolled / 600;
    });
  }

});

// Page transition animation
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: scaleY(0); transform-origin: top; }
    to { transform: scaleY(1); transform-origin: top; }
  }
  @keyframes slideOut {
    from { transform: scaleY(1); transform-origin: bottom; }
    to { transform: scaleY(0); transform-origin: bottom; }
  }
`;
document.head.appendChild(style);

// Add transition overlay
const overlay = document.createElement('div');
overlay.id = 'pageTransition';
overlay.className = 'page-transition';
document.body.appendChild(overlay);
