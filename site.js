// Until BOKLY_APP_STORE_ID is set in config.js, the Install App button is
// shown but inactive and the QR code stays hidden.
if (/^[0-9]+$/.test(BOKLY_APP_STORE_ID)) {
  document.querySelectorAll('[data-store]').forEach(link => {
    link.href = 'https://apps.apple.com/se/app/id' + BOKLY_APP_STORE_ID;
  });
  document.querySelectorAll('[data-qr]').forEach(qr => { qr.hidden = false; });
} else {
  document.querySelectorAll('[data-store]').forEach(link => link.setAttribute('aria-disabled', 'true'));
}
