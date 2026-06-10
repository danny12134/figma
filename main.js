/* ============================================
   MINDIC VILLAGE — main.js
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* ── Active nav link ── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    const y = window.scrollY + 80;
    sections.forEach(s => {
      if (y >= s.offsetTop && y < s.offsetTop + s.offsetHeight) {
        navLinks.forEach(l => {
          l.classList.toggle('active', l.getAttribute('href') === `#${s.id}`);
        });
      }
    });
  }, { passive: true });

  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('navLinks');
  const navAuth = document.getElementById('navAuth');
  hamburger.addEventListener('click', () => {
    const open = navLinksList.classList.toggle('open');
    navAuth.classList.toggle('open', open);
    const [s1, s2, s3] = hamburger.querySelectorAll('span');
    s1.style.transform = open ? 'translateY(7px) rotate(45deg)' : '';
    s2.style.opacity   = open ? '0' : '';
    s3.style.transform = open ? 'translateY(-7px) rotate(-45deg)' : '';
  });

  
  const track   = document.getElementById('carouselTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (track) {
    const cards = [...track.querySelectorAll('.news-card')];
    let idx = 0;

    const visible = () => window.innerWidth <= 640 ? 1 : window.innerWidth <= 900 ? 2 : 3;
    const cardW   = () => cards[0].offsetWidth + 20;
    const maxIdx  = () => cards.length - visible();

    const update = () => {
      track.style.transform = `translateX(-${idx * cardW()}px)`;
      prevBtn.disabled = idx <= 0;
      nextBtn.disabled = idx >= maxIdx();
    };

    prevBtn.addEventListener('click', () => { if (idx > 0) { idx--; update(); } });
    nextBtn.addEventListener('click', () => { if (idx < maxIdx()) { idx++; update(); } });
    window.addEventListener('resize', () => { idx = Math.min(idx, Math.max(0, maxIdx())); update(); });

    let tx = 0;
    track.addEventListener('touchstart', e => { tx = e.changedTouches[0].clientX; }, { passive: true });
    track.addEventListener('touchend',   e => {
      const diff = tx - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        if (diff > 0 && idx < maxIdx()) { idx++; update(); }
        if (diff < 0 && idx > 0)        { idx--; update(); }
      }
    }, { passive: true });

    /* Auto-slide */
    let timer = setInterval(() => { idx = idx < maxIdx() ? idx + 1 : 0; update(); }, 5000);
    track.addEventListener('mouseenter', () => clearInterval(timer));
    track.addEventListener('mouseleave', () => {
      timer = setInterval(() => { idx = idx < maxIdx() ? idx + 1 : 0; update(); }, 5000);
    });

    update();
  }

  /* ── Map overlay ── */
  document.getElementById('mapOverlay')?.addEventListener('click', () => {
    window.open('https://www.openstreetmap.org/?mlat=48.1511&mlon=27.7927#map=14/48.1511/27.7927', '_blank');
  });

  /* ── Scroll reveal ── */
  const ro = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.news-card, .despre-text-col, .despre-map-col, .section-title').forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 70}ms`;
    ro.observe(el);
  });

  /* ── Smooth scroll ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) {
        e.preventDefault();
        window.scrollTo({ top: t.offsetTop - navbar.offsetHeight - 8, behavior: 'smooth' });
        navLinksList.classList.remove('open');
        navAuth.classList.remove('open');
      }
    });
  });

});
