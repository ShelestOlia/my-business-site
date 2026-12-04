const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const contactForm = document.querySelector('#contactForm');
const formStatus = document.querySelector('#formStatus');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get('name') || '').trim();
  const email = String(data.get('email') || '').trim();
  const message = String(data.get('message') || '').trim();

  const subject = encodeURIComponent('Packaging enquiry — EcoPack UA');
  const body = encodeURIComponent(
    `Hello EcoPack UA,\n\nMy name is ${name}.\nBusiness email: ${email}\n\nProject details:\n${message}\n\nKind regards,\n${name}`
  );

  formStatus.textContent = 'Your email app should open with the enquiry prepared.';
  window.location.href = `mailto:YOUR_EMAIL@example.com?subject=${subject}&body=${body}`;
});
