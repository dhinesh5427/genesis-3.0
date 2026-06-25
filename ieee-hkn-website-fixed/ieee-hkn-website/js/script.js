/* =====================================================================
   IEEE HKN Genesis 3.0 — Front-end interactivity (Enhanced UI/UX)
   No backend calls — only drives UI state:
   mobile nav, scroll effects, countdown, scroll-reveal, and toast.
   ===================================================================== */

// ── Mobile nav ──────────────────────────────────────────────────────
function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}
function closeMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
}

// ── Smooth scroll for anchor links ──────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Registration form (front-end only — shows confirmation toast) ────
function handleSubmit() {
  const toast = document.getElementById('toast');
  toast.style.opacity = '1';
  toast.style.transform = 'translateX(-50%) translateY(0)';
  setTimeout(() => {
    toast.style.opacity = '0';
  }, 3500);
}

// ── Navbar scroll effect ─────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 40) {
    nav.style.borderBottomColor = 'rgba(79,172,254,0.25)';
    nav.classList.add('scrolled');
  } else {
    nav.style.borderBottomColor = 'rgba(79,172,254,0.15)';
    nav.classList.remove('scrolled');
  }
}, { passive: true });

// ── Scroll-reveal animation ──────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Unobserve after first reveal for performance
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal, .fade-in').forEach(el => {
  revealObserver.observe(el);
});

// ── Countdown Timer ──────────────────────────────────────────────────
// Registration deadline — set 5 days before event for urgency
const REG_DEADLINE = new Date('2026-07-07T23:59:59');
const EVENT_DATE   = new Date('2026-07-12T09:00:00');

function pad(n) {
  return String(n).padStart(2, '0');
}

function updateCountdown() {
  const now  = new Date();
  const diff = REG_DEADLINE - now;

  if (diff <= 0) {
    // Check if event itself is over
    if (new Date() >= EVENT_DATE) {
      document.getElementById('countdown-wrapper').classList.add('hidden');
      document.getElementById('cd-ended').classList.remove('hidden');
    } else {
      // Registrations closed but event upcoming
      document.getElementById('countdown-wrapper').classList.add('hidden');
      const ended = document.getElementById('cd-ended');
      ended.classList.remove('hidden');
      ended.innerHTML = '<span class="text-lg font-semibold" style="color:#FFB347;">⏰ Registrations Closed — Event on Jul 12!</span>';
    }
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days    = Math.floor(totalSeconds / (60 * 60 * 24));
  const hours   = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById('cd-days').textContent  = pad(days);
  document.getElementById('cd-hours').textContent = pad(hours);
  document.getElementById('cd-mins').textContent  = pad(minutes);
  document.getElementById('cd-secs').textContent  = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);
