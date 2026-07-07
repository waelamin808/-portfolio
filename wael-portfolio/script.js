/* =====================
   PORTFOLIO JAVASCRIPT
   Wael Hashem Amin
   ===================== */

'use strict';

// =====================
// LOADER
// =====================
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1800);
});

// =====================
// NAVBAR SCROLL
// =====================
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
const scrollTopBtn = document.getElementById('scrollTop');
const hamburger = document.getElementById('hamburger');
const navLinksContainer = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Navbar style
  if (scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');

  // Scroll top button
  if (scrollY > 400) scrollTopBtn.classList.add('visible');
  else scrollTopBtn.classList.remove('visible');

  // Active nav link
  let current = '';
  sections.forEach(section => {
    if (scrollY >= section.offsetTop - 100) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
});

// Scroll to top
scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Hamburger
hamburger?.addEventListener('click', () => {
  navLinksContainer.classList.toggle('open');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinksContainer.classList.remove('open'));
});

// =====================
// TYPEWRITER EFFECT
// =====================
const typewriterEl = document.getElementById('typewriter');
const words = ['متخصص', 'محترف', 'استراتيجي'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeWriter() {
  if (!typewriterEl) return;
  const currentWord = words[wordIndex];
  if (isDeleting) {
    typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
  }
  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    setTimeout(typeWriter, 1800);
    return;
  }
  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeWriter, 400);
    return;
  }
  setTimeout(typeWriter, isDeleting ? 80 : 120);
}
setTimeout(typeWriter, 2000);

// =====================
// COUNTER ANIMATION
// =====================
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  let current = 0;
  const increment = target / 50;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.round(current);
  }, 40);
}

// =====================
// INTERSECTION OBSERVER (AOS + Counters)
// =====================
const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

// AOS animations
const aosObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.aosDelay || 0;
      setTimeout(() => entry.target.classList.add('aos-animate'), parseInt(delay));
      aosObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('[data-aos]').forEach(el => aosObserver.observe(el));

// Counter observer
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

// =====================
// PROJECT FILTERS
// =====================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeIn 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// =====================
// PROFILE IMAGE FALLBACK
// =====================
const profileImg = document.getElementById('profileImg');
if (profileImg) {
  profileImg.addEventListener('error', () => {
    const frame = profileImg.parentElement;
    const placeholder = document.createElement('div');
    placeholder.className = 'profile-placeholder';
    placeholder.innerHTML = `
      <div class="profile-placeholder-icon">👤</div>
      <div class="profile-placeholder-text">
        <strong style="color: #E2E8F0; display:block; font-size:1.1rem; margin-bottom:4px;">وائل هاشم أمين</strong>
        مسوّق رقمي متخصص
      </div>
    `;
    frame.replaceChild(placeholder, profileImg);
  });
}

// =====================
// CONTACT FORM
// =====================
const contactForm = document.getElementById('contactForm');
contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const userEmail = document.getElementById('email').value;
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value;

  // فتح الواتساب والإيميل معاً
  const waText = `مرحباً وائل! 👋\nاسمي: ${name}\nبريدي: ${userEmail}\nالخدمة: ${service}\nرسالتي: ${message}`;
  const waLink = `https://wa.me/201202046633?text=${encodeURIComponent(waText)}`;

  const mailSubject = `طلب خدمة: ${service} — ${name}`;
  const mailBody = `مرحباً وائل،\n\nاسمي: ${name}\nبريدي الإلكتروني: ${userEmail}\nالخدمة المطلوبة: ${service}\n\nرسالتي:\n${message}`;
  const mailLink = `mailto:waelyassin808@gmail.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

  window.open(waLink, '_blank');
  setTimeout(() => { window.location.href = mailLink; }, 800);

  // إعادة تعيين الفورم مع رسالة نجاح
  contactForm.reset();
  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<span>✅ تم الإرسال بنجاح!</span>';
  btn.style.background = 'linear-gradient(135deg, #10B981, #059669)';
  setTimeout(() => { btn.innerHTML = originalText; btn.style.background = ''; }, 3000);
});

// =====================
// SMOOTH SCROLL
// =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// =====================
// PARALLAX HERO ORBS
// =====================
window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  const orbs = document.querySelectorAll('.hero-orb');
  orbs.forEach((orb, i) => {
    const speed = (i + 1) * 0.5;
    orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
  });
});

// =====================
// CARD TILT EFFECT
// =====================
document.querySelectorAll('.service-card, .project-card, .cert-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    card.style.transform = `translateY(-6px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

console.log('🚀 Portfolio Loaded — Wael Hashem Amin | Digital Marketing Specialist');

// =====================
// CERTIFICATES MODAL
// =====================
var certData = {
  'cert-egyptfwd': { title: 'Digital Marketing Challenger Track', img: 'assets/cert-egyptfwd.jpg', date: 'يناير 2021', issuer: 'Egypt FWD × ITIDA × Udacity', verify: null },
  'cert-udacity': { title: 'Advanced Digital Marketing Nanodegree', img: 'assets/cert-udacity.jpg', date: 'يونيو 2021', issuer: 'Udacity × وزارة الاتصالات المصرية', verify: 'https://confirm.udacity.com/6TCKG9X2' },
  'cert-udacity-pro': { title: 'Digital Marketing Professional Nanodegree', img: 'assets/cert-udacity-pro.jpg', date: 'مارس 2021', issuer: 'Udacity × وزارة الاتصالات المصرية', verify: 'https://confirm.udacity.com/NDY3J7GU' },
  'cert-itida': { title: 'ITIDA Gigs Freelancer Program', img: 'assets/cert-itida.jpg', date: '2021', issuer: 'ITIDA × eyouth', verify: null },
  'cert-arabcoders': { title: 'Android Development Track', img: 'assets/cert-arabcoders.jpg', date: 'مارس 2021', issuer: 'مبادرة مليون مبرمج عربي × Udacity', verify: null },
  'cert-dff': { title: 'شهادة هندسة الأوامر — 1 Million Prompters', img: 'assets/cert-dff.jpg', date: '2024', issuer: 'Dubai Future Foundation', verify: null }
};

document.body.insertAdjacentHTML('beforeend',
  '<div id="certModal" class="cert-modal-overlay">' +
    '<div class="cert-modal-box">' +
      '<button class="cert-modal-close" id="certModalClose" aria-label="إغلاق">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="24" height="24"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
      '</button>' +
      '<div class="cert-modal-img-wrap">' +
        '<img id="certModalImg" src="" alt="الشهادة" />' +
        '<div class="cert-modal-loader" id="certModalLoader"><div class="spinner"></div></div>' +
      '</div>' +
      '<div class="cert-modal-info">' +
        '<h3 id="certModalTitle"></h3>' +
        '<p id="certModalIssuer" class="cert-modal-issuer"></p>' +
        '<p id="certModalDate" class="cert-modal-date"></p>' +
        '<div id="certModalActions"></div>' +
      '</div>' +
    '</div>' +
  '</div>'
);

function openCertModal(certId) {
  var data = certData[certId];
  if (!data) return;
  document.getElementById('certModalTitle').textContent = data.title;
  document.getElementById('certModalIssuer').textContent = '🏛️ ' + data.issuer;
  document.getElementById('certModalDate').textContent = '📅 ' + data.date;
  var actionsEl = document.getElementById('certModalActions');
  actionsEl.innerHTML = data.verify ? '<a href="' + data.verify + '" target="_blank" class="cert-verify-btn">✅ تحقق من الشهادة</a>' : '';
  var imgEl = document.getElementById('certModalImg');
  var loader = document.getElementById('certModalLoader');
  imgEl.src = ''; imgEl.style.opacity = '0';
  loader.style.display = 'flex';
  document.getElementById('certModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  var tmp = new Image();
  tmp.onload = function() { imgEl.src = data.img; imgEl.style.opacity = '1'; loader.style.display = 'none'; };
  tmp.onerror = function() {
    loader.style.display = 'none'; imgEl.style.opacity = '1'; imgEl.src = '';
    var wrap = imgEl.parentElement;
    wrap.querySelector('.cert-img-placeholder') && wrap.querySelector('.cert-img-placeholder').remove();
    var ph = document.createElement('div'); ph.className = 'cert-img-placeholder';
    ph.innerHTML = '<span>🎓</span><p>اسم الصورة المطلوب:<br><code>' + data.img.split('/')[1] + '</code></p>';
    wrap.appendChild(ph);
  };
  tmp.src = data.img;
}

function closeCertModal() {
  document.getElementById('certModal').classList.remove('open');
  document.body.style.overflow = '';
  var ph = document.querySelector('.cert-img-placeholder');
  if (ph) ph.remove();
}

document.getElementById('certModalClose').addEventListener('click', closeCertModal);
document.getElementById('certModal').addEventListener('click', function(e) { if (e.target.id === 'certModal') closeCertModal(); });
document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeCertModal(); });

document.querySelectorAll('.cert-card').forEach(function(card) {
  var id = card.dataset.certId;
  if (id) { card.style.cursor = 'pointer'; card.addEventListener('click', function() { openCertModal(id); }); }
});
