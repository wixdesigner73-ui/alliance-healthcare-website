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

// Services dropdown: click/tap support and Escape to close.
const drop = document.querySelector('.drop');
const dropButton = drop.querySelector('button');
const setDrop = (open) => {
  drop.classList.toggle('open', open);
  dropButton.setAttribute('aria-expanded', open);
};
dropButton.addEventListener('click', () => setDrop(!drop.classList.contains('open')));
document.addEventListener('click', (e) => { if (!drop.contains(e.target)) setDrop(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { setDrop(false); document.activeElement.blur(); }
});
