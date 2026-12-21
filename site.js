// Set only after verifying the public Swedish App Store listing.
// Until then, Install App buttons scroll to the install section and the one
// inside it stays inactive. Once set, every Install App button opens the
// App Store and the QR code appears on desktop.
const appStoreId = '';
const live = /^[0-9]+$/.test(appStoreId);

document.querySelectorAll('[data-store]').forEach(link => {
  if (live) {
    link.href = 'https://apps.apple.com/se/app/id' + appStoreId;
    link.removeAttribute('aria-disabled');
  } else if (link.hasAttribute('data-store-only')) {
    link.setAttribute('aria-disabled', 'true');
  }
});
if (live) document.querySelector('#qr').hidden = false;
