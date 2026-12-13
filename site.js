// Menú del celular
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navegacion');
function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menú');
}
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('is-open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('is-open')) { closeMenu(); menuButton.focus(); }
});
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);

// "Compartilo con alguien que lo necesite": usa el menú de compartir del celular si existe; si no, abre WhatsApp.
document.querySelectorAll('[data-share]').forEach(link => {
  link.addEventListener('click', async event => {
    if (!navigator.share) return;
    event.preventDefault();
    try {
      await navigator.share({ title: 'Alan Dente | Finanzas con propósito', text: 'Te comparto la página de Alan Dente, te puede ayudar a ordenar tus finanzas.', url: 'https://sirixgoulds.github.io/Alandente/' });
    } catch (e) { /* la persona canceló */ }
  });
});

// Asunto del formulario según el servicio elegido
const subject = document.getElementById('asunto');
const services = { mentoria: 'Consulta sobre mentoría 1 a 1', grupal: 'Consulta sobre el programa grupal' };
const selectedService = new URLSearchParams(window.location.search).get('servicio');
if (subject && services[selectedService]) subject.value = services[selectedService];
