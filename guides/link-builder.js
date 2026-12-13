'use strict';
(() => {
  const panel = document.getElementById('make-link');
  const number = panel.querySelector('[data-number]');
  const message = panel.querySelector('[data-draft]');
  const result = panel.querySelector('textarea[readonly]');
  const copy = panel.querySelector('button');
  const status = panel.querySelector('[role=status]');
  const html = panel.dataset.format === 'html';

  function refresh() {
    const raw = number.value.trim().replace(/[ ()-]/g, '').replace(/^\+/, '');
    const valid = /^[1-9][0-9]{6,14}$/.test(raw);
    copy.disabled = !valid;
    status.textContent = raw && !valid ? 'Check the country code and number. Use 7 to 15 digits in total.' : '';
    result.value = '';
    if (!valid) return;
    const text = message.value.trim();
    const url = 'https://wa.me/' + raw + (text ? '?text=' + encodeURIComponent(text) : '');
    result.value = html
      ? '<a href="' + url + '" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>'
      : url;
  }
  panel.addEventListener('input', refresh);
  copy.addEventListener('click', async () => {
    if (!result.value) return;
    const value = result.value;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      result.focus();
      result.select();
      status.textContent = 'Copy the selected text manually.';
      return;
    }
    if (result.value === value) status.textContent = html ? 'HTML copied.' : 'Button URL copied.';
    try {
      if (typeof gtag === 'function') gtag('event', html ? 'html_link_copy' : 'wordpress_link_copy');
    } catch (_) { /* Copy works without analytics. */ }
  });
  refresh();
})();
