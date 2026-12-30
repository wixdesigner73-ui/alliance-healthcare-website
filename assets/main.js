const burger = document.querySelector('.burger');
const menu = document.querySelector('nav');
burger.addEventListener('click', () => {
  burger.setAttribute('aria-expanded', menu.classList.toggle('open'));
});

// Demo forms: nothing is sent or stored.
document.querySelectorAll('form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.querySelector('.status').textContent = 'Thank you! This is a demo form, so nothing was sent.';
    form.reset();
  });
});
