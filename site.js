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
  document.querySelector('.status').textContent = sv ? 'För iPhone i hela Sverige' : 'On iPhone across Sweden';
  document.querySelectorAll('[data-store]').forEach(link => {
    link.href = 'https://apps.apple.com/se/app/id' + appStoreId;
    link.textContent = sv ? 'Hämta i App Store' : 'Download on the App Store';
  });
  document.querySelector('#qr').hidden = false;
}
