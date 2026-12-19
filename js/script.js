const $ = (s, all) => all ? [...document.querySelectorAll(s)] : document.querySelector(s);

// Theme toggle (remembers choice)
const root = document.documentElement;
try { root.dataset.theme = localStorage.getItem('theme') || 'light'; } catch {}
$('#theme').onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
};

// Hero name: letters get bolder near the mouse
const name = $('#name');
name.innerHTML = [...name.textContent].map(c => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('');
const letters = $('#name span', true);
const hero = $('.hero');
hero.addEventListener('mousemove', e => {
  letters.forEach(l => {
    const r = l.getBoundingClientRect();
    const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
    const w = Math.max(250, 800 - d * 2.2);
    l.style.fontVariationSettings = `'wght' ${w}`;
    l.style.color = w > 600 ? 'var(--accent)' : '';
  });
});
hero.addEventListener('mouseleave', () => letters.forEach(l => { l.style.fontVariationSettings = "'wght' 250"; l.style.color = ''; }));

// Typing effect
const words = ['clean websites', 'useful apps', 'creative ideas'];
let w = 0, i = 0, del = false;
(function type() {
  const t = words[w];
  $('#typed').textContent = t.slice(0, i += del ? -1 : 1);
  let delay = del ? 45 : 90;
  if (!del && i === t.length) { del = true; delay = 1400; }
  else if (del && i === 0) { del = false; w = (w + 1) % words.length; delay = 400; }
  setTimeout(type, delay);
})();

// Scroll progress + mouse spotlight
addEventListener('scroll', () => {
  const h = document.documentElement;
  $('#progress').style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
});
addEventListener('mousemove', e => {
  $('#spot').style.setProperty('--x', e.clientX + 'px');
  $('#spot').style.setProperty('--y', e.clientY + 'px');
});

// Reveal cards/timeline + count-up numbers
$('.card, .timeline li', true).forEach(el => el.classList.add('reveal'));
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  if (e.target.matches('.stats')) $('[data-count]', true).forEach(n => {
    const end = +n.dataset.count; let v = 0;
    const id = setInterval(() => { n.textContent = ++v; if (v >= end) clearInterval(id); }, 1200 / end);
  });
  io.unobserve(e.target);
}), { threshold: 0, rootMargin: "0px 0px -8% 0px" });
$('.reveal, .stats', true).forEach(el => io.observe(el));
// Safety net: never leave content hidden
setTimeout(() => $('.reveal', true).forEach(el => el.classList.add('in')), 3000);

// 3D tilt on project cards
$('[data-tilt]', true).forEach(c => {
  c.addEventListener('mousemove', e => {
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
  });
  c.addEventListener('mouseleave', () => c.style.transform = '');
});

// Contact form: validates, then opens the visitor's email app
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, s = $('#status');
  let ok = true;
  [...f.elements].filter(x => x.name).forEach(x => {
    const bad = !x.value.trim() || (x.type === 'email' && !/^\S+@\S+\.\S+$/.test(x.value));
    x.classList.toggle('bad', bad); if (bad) ok = false;
  });
  if (!ok) { s.textContent = 'Please fill every field with valid details.'; return; }
  s.textContent = 'Thanks! Opening your email app...';
  location.href = `mailto:msohail3249@gmail.com?subject=Portfolio message from ${encodeURIComponent(f.name.value)}&body=${encodeURIComponent(f.msg.value)}`;
});

$('#year').textContent = new Date().getFullYear();
