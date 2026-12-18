(() => {
  'use strict';
  const section = document.querySelector('.chat-section');
  if (!section) return;
  const dialog = section.querySelector('dialog');
  if (typeof dialog.showModal !== 'function') return;
  const invite = section.querySelector('.chat-invite');
  const form = section.querySelector('form');
  const input = form.querySelector('textarea');
  const status = section.querySelector('.chat-status');
  invite.setAttribute('aria-haspopup', 'dialog');
  invite.setAttribute('aria-controls', dialog.id);
  invite.addEventListener('click', event => {
    event.preventDefault();
    dialog.showModal();
    input.focus();
  });
  section.querySelector('.chat-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => invite.focus());
  form.addEventListener('submit', event => {
    event.preventDefault();
    const message = input.value.trim();
    if (!message) {
      input.setCustomValidity('Please write a message first.');
      input.reportValidity();
      return;
    }
    const subject = encodeURIComponent('Hello from your website');
    const body = encodeURIComponent(message);
    window.location.href = `mailto:binwei.yao@wisc.edu?subject=${subject}&body=${body}`;
    status.textContent = 'Please finish sending in your email app. Your note is still here to copy if needed.';
  });
  input.addEventListener('input', () => input.setCustomValidity(''));
})();
