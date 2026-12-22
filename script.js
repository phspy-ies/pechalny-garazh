const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Открыть меню');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const status = document.querySelector('#form-status');

  if (!name || !message || !email || !email.includes('@')) {
    status.textContent = 'Проверьте заполнение полей и укажите корректный Email с символом @.';
    return;
  }

  const subject = encodeURIComponent('Заявка с сайта — ' + name);
  const body = encodeURIComponent('Имя: ' + name + '\nEmail: ' + email + '\n\nСообщение:\n' + message);
  status.textContent = 'Открываем почтовую программу для отправки сообщения.';
  window.location.href = 'mailto:hello@garage.example?subject=' + subject + '&body=' + body;
});
