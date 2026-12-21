const loans = document.querySelector('#count');
function updateEarnings() {
  document.querySelector('#num').textContent = loans.value;
  document.querySelector('output').value = loans.value * 30 + ' kr';
}
loans.addEventListener('input', updateEarnings);
updateEarnings();

// Set only after verifying the public Swedish listing.
const appStoreId = '';
if (/^[0-9]+$/.test(appStoreId)) {
  const sv = document.documentElement.lang === 'sv';
  document.querySelector('nav .btn').setAttribute('data-store', '');
  document.querySelectorAll('[data-store]').forEach(link => {
    link.removeAttribute('aria-disabled');
    if (link.classList.contains('store-note')) {
      link.className = 'btn';
      document.querySelector('.actions').prepend(link);
      document.querySelector('.actions a[href="#how"]').classList.remove('btn');
    }
    link.href = 'https://apps.apple.com/se/app/id' + appStoreId;
    link.textContent = sv ? 'Hämta i App Store' : 'Download on the App Store';
  });
  document.querySelector('#qr').hidden = false;
}
