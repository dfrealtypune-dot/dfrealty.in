const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const body = encodeURIComponent(
    `Hello DF Realty, I have a website enquiry.\nName: ${form.get('name')}\nPhone: ${form.get('phone')}\nInterested in: ${form.get('interest')}\nRequirements: ${form.get('message') || 'Not provided'}`
  );
  window.location.href = `https://wa.me/918177942263?text=${body}`;
});
