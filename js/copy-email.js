// Copy-email button in the footer: copies the address and confirms with "Copied!"
document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
  var label = btn.querySelector('.copy-email-label');
  var status = btn.parentElement.querySelector('.copy-email-status');
  var address = btn.getAttribute('data-copy-email');
  var timer;
  function done(ok) {
    label.textContent = ok ? 'Copied!' : 'Copy failed';
    btn.classList.toggle('is-copied', ok);
    if (status) status.textContent = ok ? 'Email address copied' : 'Could not copy the email address';
    clearTimeout(timer);
    timer = setTimeout(function () { label.textContent = 'Copy'; btn.classList.remove('is-copied'); if (status) status.textContent = ''; }, 2200);
  }
  function fallback() {
    var t = document.createElement('textarea');
    t.value = address; t.setAttribute('readonly', ''); t.style.position = 'absolute'; t.style.left = '-9999px';
    document.body.appendChild(t); t.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(t); done(ok);
  }
  btn.addEventListener('click', function () {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(address).then(function () { done(true); }, fallback);
    } else { fallback(); }
  });
});
