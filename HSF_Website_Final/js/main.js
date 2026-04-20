// Navbar scroll
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}

// Mobile menu
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
    const s = hamburger.querySelectorAll('span');
    s[0].style.transform = open ? 'rotate(45deg) translate(5px,5px)' : '';
    s[1].style.opacity   = open ? '0' : '1';
    s[2].style.transform = open ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

// Scroll reveal
const ro = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => ro.observe(el));

// Counter animation
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const dur = 1800, step = 16;
  const inc = target / (dur / step);
  let cur = 0;
  const t = setInterval(() => {
    cur += inc;
    if (cur >= target) { cur = target; clearInterval(t); }
    el.textContent = (Number.isInteger(target) ? Math.floor(cur) : cur.toFixed(1)) + suffix;
  }, step);
}
const co = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('[data-target]').forEach(animateCounter);
      co.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
document.querySelectorAll('.impact-strip, .hero-stats').forEach(el => co.observe(el));

// Gallery filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.gallery-item').forEach(item => {
      const show = filter === 'all' || item.dataset.category === filter;
      item.style.opacity = show ? '1' : '0';
      setTimeout(() => { item.style.display = show ? '' : 'none'; }, show ? 0 : 280);
      if (show) item.style.display = '';
    });
  });
});

// Lightbox
const lb      = document.getElementById('lightbox');
const lbImg   = document.getElementById('lightbox-img');
const lbCap   = document.getElementById('lightbox-caption');
const lbClose = document.getElementById('lb-close');
const lbPrev  = document.getElementById('lb-prev');
const lbNext  = document.getElementById('lb-next');
let items = [], idx = 0;

function openLb(i) {
  items = [...document.querySelectorAll('.gallery-item[data-src]')];
  idx = i; showLb(idx);
  lb.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function showLb(i) {
  const it = items[i];
  if (!it) return;
  lbImg.src = it.dataset.src;
  lbImg.alt = it.dataset.caption || '';
  lbCap.textContent = it.dataset.caption || '';
}
function closeLb() { lb.classList.remove('active'); document.body.style.overflow = ''; }

if (lb) {
  document.querySelectorAll('.gallery-item[data-src]').forEach((it, i) => it.addEventListener('click', () => openLb(i)));
  lbClose && lbClose.addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  lbPrev && lbPrev.addEventListener('click', () => { idx = (idx - 1 + items.length) % items.length; showLb(idx); });
  lbNext && lbNext.addEventListener('click', () => { idx = (idx + 1) % items.length; showLb(idx); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('active')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft')  { idx = (idx - 1 + items.length) % items.length; showLb(idx); }
    if (e.key === 'ArrowRight') { idx = (idx + 1) % items.length; showLb(idx); }
  });
}

// Donate amounts
document.querySelectorAll('.donate-amt').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.donate-amt').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  });
});

// Contact form
const cf = document.getElementById('contact-form');
if (cf) {
  cf.addEventListener('submit', e => {
    e.preventDefault();
    const btn = cf.querySelector('button[type="submit"]');
    btn.textContent = 'Sending...';
    btn.disabled = true;
    setTimeout(() => { btn.textContent = 'Message Sent!'; btn.style.background = '#10b981'; cf.reset(); }, 1400);
  });
}

// Active nav
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-link').forEach(l => { if (l.getAttribute('href') === page) l.classList.add('active'); });
