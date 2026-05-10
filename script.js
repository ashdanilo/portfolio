// ── TYPING EFFECT ──
const words = ['Djidoula', 'Admin Réseaux & Sytèmes', 'Sécurité Informatique', 'Licence ESGIS-Togo'];
let wi = 0, ci = 0, deleting = false;
const typed = document.querySelector('.typed');

function type() {
  const word = words[wi];
  if (!deleting) {
    typed.textContent = word.slice(0, ci + 1);
    ci++;
    if (ci === word.length) {
      deleting = true;
      setTimeout(type, 1500);
      return;
    }
  } else {
    typed.textContent = word.slice(0, ci - 1);
    ci--;
    if (ci === 0) {
      deleting = false;
      wi = (wi + 1) % words.length;
    }
  }
  setTimeout(type, deleting ? 60 : 100);
}

type();

// ── ANIMATIONS AU SCROLL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));