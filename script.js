const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('quoteForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const data = new FormData(this);
  const message = [
    'Hello ERANESS ELECTRICAL ENGINEERING LTD, I would like to request a quotation.',
    'Name: ' + data.get('name'),
    'Phone: ' + data.get('phone'),
    'Service: ' + data.get('service'),
    'Project details: ' + (data.get('message') || 'Not provided')
  ].join('\n');
  window.open('https://wa.me/233247793187?text=' + encodeURIComponent(message), '_blank');
});
