const sv = document.documentElement.lang === 'sv';
const kr = n => n.toLocaleString(sv ? 'sv-SE' : 'en-GB') + ' kr';

// Lender earnings calculator: 30 kr per completed loan.
const books = document.querySelector('#books');
const rate = document.querySelector('#rate');
function fill(input) {
  const p = (input.value - input.min) / (input.max - input.min) * 100;
  input.style.setProperty('--p', p + '%');
}
function updateEarnings() {
  const year = books.value * rate.value * 30;
  document.querySelector('#books-v').textContent = books.value;
  document.querySelector('#rate-v').textContent = rate.value;
  document.querySelector('#year').value = kr(year);
  document.querySelector('#month').textContent = kr(Math.round(year / 12));
  fill(books); fill(rate);
}
if (books && rate) {
  books.addEventListener('input', updateEarnings);
  rate.addEventListener('input', updateEarnings);
  updateEarnings();
}

// Set only after verifying the public Swedish App Store listing.
// Turns the hero button and the nav button into App Store links and shows the QR code.
const appStoreId = '';
if (/^[0-9]+$/.test(appStoreId)) {
  const url = 'https://apps.apple.com/se/app/id' + appStoreId;
  const primary = document.querySelector('[data-primary]');
  primary.href = url;
  primary.textContent = sv ? 'Hämta i App Store' : 'Download on the App Store';
  document.querySelectorAll('[data-store]').forEach(link => {
    link.href = url;
    link.hidden = false;
  });
  document.querySelector('#qr').hidden = false;
}
