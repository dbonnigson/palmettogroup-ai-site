// Contact form handler
(function () {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const status = form.querySelector('.form-status');
  const submitBtn = form.querySelector('button[type="submit"]');

  function showMessage(type, msg) {
    status.className = 'form-status ' + type;
    status.textContent = msg;
  }

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    if (form._gotcha && form._gotcha.value) return; // honeypot
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    showMessage('', '');

    try {
      // PRODUCTION: replace this block with a real fetch to your form endpoint.
      await new Promise(r => setTimeout(r, 800)); // simulate network

      showMessage('success', 'Got it. Dane will get back to you within 1 business day.');
      form.reset();
      submitBtn.textContent = 'Send message';
    } catch (err) {
      showMessage('error', 'Something went wrong. Please email hello@palmettogroup.ai directly.');
      submitBtn.textContent = 'Send message';
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
