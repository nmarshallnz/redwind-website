function toggleMenu(btn) {
  const expanded = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', !expanded);
  document.querySelector('.nav-links').classList.toggle('open');
}
document.querySelector('.nav-burger').addEventListener('click', function () {
  toggleMenu(this);
});
// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
    document.querySelector('.nav-burger').setAttribute('aria-expanded', 'false');
  });
});
// Smooth scroll polyfill for Safari
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});
