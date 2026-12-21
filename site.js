// Set only after verifying the public Swedish App Store listing.
// Until then the Install App button is shown but inactive.
const appStoreId = '';

document.querySelectorAll('[data-store]').forEach(link => {
  if (/^[0-9]+$/.test(appStoreId)) {
    link.href = 'https://apps.apple.com/se/app/id' + appStoreId;
  } else {
    link.setAttribute('aria-disabled', 'true');
  }
});
