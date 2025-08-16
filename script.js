/* ============================================================
   script.js — Part 1: Mobile Navigation & Sticky Header
   ============================================================ */

// ---------- Mobile Navigation Toggle ----------
const navToggle = document.querySelector('.nav__toggle');
const navLinks = document.querySelector('.nav__links');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open'); // Animate hamburger to X
  navLinks.classList.toggle('open');  // Slide in mobile menu
});

// Close mobile nav when link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ---------- Sticky Header on Scroll ----------
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('header--scrolled');
  } else {
    header.classList.remove('header--scrolled');
  }
});

/* ============================================================
   script.js — Part 2: Smooth Scroll, Section Reveal, Skills Bars
   ============================================================ */

// ---------- Smooth Scroll for Internal Links ----------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ---------- Section Reveal on Scroll ----------
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal--visible');
      revealObserver.unobserve(entry.target); // Animate once
    }
  });
}, {
  threshold: 0.1
});

revealElements.forEach(el => revealObserver.observe(el));

// ---------- Skills Progress Bar Animation ----------
const skillsSection = document.querySelector('.skills');
const skillBars = document.querySelectorAll('.skill-bar-fill');

const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillBars.forEach(bar => {
        const percent = bar.getAttribute('data-percent');
        bar.style.width = percent + '%';
      });
      skillsObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.3
});

if (skillsSection) {
  skillsObserver.observe(skillsSection);
}
/* ============================================================
   script.js — Part 3: Modals, Theme Toggle, Back-to-Top Button
   ============================================================ */

// ---------- Project Modal Popups ----------
const modal = document.querySelector('.modal');
const modalContent = document.querySelector('.modal-content');
const modalClose = document.querySelector('.modal-close');
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
  card.addEventListener('click', () => {
    const content = card.querySelector('.project-details').innerHTML;
    modalContent.innerHTML = content;
    modal.classList.add('modal--open');
  });
});

modalClose.addEventListener('click', () => {
  modal.classList.remove('modal--open');
});

modal.addEventListener('click', e => {
  if (e.target === modal) {
    modal.classList.remove('modal--open');
  }
});

// ---------- Theme Toggle ----------
const themeToggle = document.querySelector('.theme-toggle');
const root = document.documentElement;

const setTheme = (mode) => {
  root.setAttribute('data-theme', mode);
  localStorage.setItem('theme', mode);
};

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  setTheme(next);
});

// Load theme on page load
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  setTheme(savedTheme);
} else {
  // If no saved theme, follow system preference
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(prefersDark ? 'dark' : 'light');
}

// ---------- Back-to-Top Button ----------
const backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ============================================================
   script.js — Part 4: Typed.js, Animate.css, Manifest Setup
   ============================================================ */

// ---------- Typed.js Initialization ----------
const typedElement = document.querySelector('.typed-text');
if (typedElement) {
  new Typed(typedElement, {
    strings: ['Backend Engineer.', 'Frontend Designer.', 'Creative Developer.'],
    typeSpeed: 60,
    backSpeed: 30,
    backDelay: 1500,
    loop: true
  });
}

// ---------- Animate.css on Scroll ----------
const animatedElements = document.querySelectorAll('[data-animate]');

const animateObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const animation = el.getAttribute('data-animate');
      el.classList.add('animate__animated', `animate__${animation}`);
      animateObserver.unobserve(el);
    }
  });
}, {
  threshold: 0.3
});

animatedElements.forEach(el => animateObserver.observe(el));

// ---------- Manifest Setup (basic PWA readiness) ----------
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(err => {
      console.warn('Service Worker registration failed:', err);
    });
  });
}
/* ============================================================
   script.js — Part 5: SEO Enhancements, Testimonials, Badges
   ============================================================ */

// ---------- Dynamic Title and Meta Description ----------
const pageTitle = document.querySelector('title');
const metaDesc = document.querySelector('meta[name="description"]');

const updateSEO = (sectionId) => {
  switch (sectionId) {
    case 'about':
      pageTitle.textContent = 'About | Gauri Mazumder';
      metaDesc.setAttribute('content', 'Learn more about Gauri Mazumder’s background, skills, and journey.');
      break;
    case 'projects':
      pageTitle.textContent = 'Projects | Gauri Mazumder';
      metaDesc.setAttribute('content', 'Explore Gauri’s portfolio of backend systems and frontend designs.');
      break;
    case 'contact':
      pageTitle.textContent = 'Contact | Gauri Mazumder';
      metaDesc.setAttribute('content', 'Get in touch with Gauri for collaborations or opportunities.');
      break;
    default:
      pageTitle.textContent = 'Gauri Mazumder | Portfolio';
      metaDesc.setAttribute('content', 'Creative backend engineer and frontend designer building recruiter-ready web experiences.');
  }
};

document.querySelectorAll('section').forEach(section => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        updateSEO(section.id);
      }
    });
  }, { threshold: 0.5 });
  observer.observe(section);
});

// ---------- Testimonials Slider ----------
const testimonials = document.querySelectorAll('.testimonial');
let currentTestimonial = 0;

const rotateTestimonials = () => {
  testimonials.forEach((t, i) => {
    t.classList.toggle('visible', i === currentTestimonial);
  });
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
};

setInterval(rotateTestimonials, 5000); // Change every 5 seconds

// ---------- Certification Badge Hover ----------
const badges = document.querySelectorAll('.certification-badge');

badges.forEach(badge => {
  badge.addEventListener('mouseenter', () => {
    badge.classList.add('badge--active');
  });
  badge.addEventListener('mouseleave', () => {
    badge.classList.remove('badge--active');
  });
});
/* ============================================================
   script.js — Part 6: Accessibility, Performance, Preload
   ============================================================ */

// ---------- Accessibility: Keyboard Navigation ----------
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const openModal = document.querySelector('.modal.modal--open');
    if (openModal) {
      openModal.classList.remove('modal--open');
    }
  }
});

// Focus trap for modal
const trapFocus = (modal) => {
  const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  modal.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
};

// Apply trap when modal opens
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    trapFocus(document.querySelector('.modal'));
  });
});

// ---------- Performance: Lazy Loading Images ----------
document.querySelectorAll('img[data-src]').forEach(img => {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        img.src = img.getAttribute('data-src');
        img.removeAttribute('data-src');
        obs.unobserve(img);
      }
    });
  }, { threshold: 0.1 });
  observer.observe(img);
});

// ---------- Reduced Motion Preference ----------
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.animate__animated').forEach(el => {
    el.classList.remove('animate__animated');
  });
}

// ---------- Preload Fonts and Key Assets ----------
const preloadLinks = [
  { href: '/fonts/Inter.woff2', as: 'font', type: 'font/woff2' },
  { href: '/images/hero-bg.jpg', as: 'image' }
];

preloadLinks.forEach(link => {
  const el = document.createElement('link');
  el.rel = 'preload';
  el.href = link.href;
  el.as = link.as;
  if (link.type) el.type = link.type;
  document.head.appendChild(el);
});
