// Fill these in when you have them.
const CONTACT_EMAIL = '';
const PRIVACY_URL = '';

const $ = s => document.querySelector(s), all = s => document.querySelectorAll(s);
const menu = $('#menu'), toggle = $('#toggle');
toggle.onclick = () => toggle.setAttribute('aria-expanded', menu.classList.toggle('open'));
all('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', false); }));

const box = $('#box');
all('.shot').forEach(b => b.onclick = () => { const i = b.querySelector('img'); $('#big').src = i.src; $('#big').alt = i.alt; box.showModal(); });
$('#close').onclick = () => box.close();
box.onclick = e => { if (e.target === box) box.close(); };

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  if (!CONTACT_EMAIL) { $('#status').textContent = 'The contact form is not set up yet, so your message was not sent.'; return; }
  const body = $('#msg').value + '\n\nFrom: ' + $('#name').value + ' (' + $('#email').value + ')';
  location.href = 'mailto:' + CONTACT_EMAIL + '?subject=DayFlow%20enquiry&body=' + encodeURIComponent(body);
  $('#status').textContent = 'Your email app should open. Press send there. Or write to ' + CONTACT_EMAIL;
});
if (PRIVACY_URL) $('#privacy').innerHTML = '<a target="_blank" rel="noopener">Privacy Policy</a>', $('#privacy a').href = PRIVACY_URL;

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .1 });
  all('section').forEach(s => io.observe(s));
}
