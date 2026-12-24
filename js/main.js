// tap to skip the opening
const intro = document.getElementById('intro');
intro.addEventListener('click', () => intro.classList.add('skip'));

// until the WhatsApp link is added, show a message instead of reloading
const wa = document.getElementById('whatsapp');
wa.addEventListener('click', (e) => {
  if (wa.getAttribute('href')) return;
  e.preventDefault();
  document.getElementById('toast').textContent = 'WhatsApp group link is coming soon.';
});
