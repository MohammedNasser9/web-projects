// Get DOM elements
const form = document.getElementById('form');
const amountInp = document.getElementById('amount');
const fromSelect = document.getElementById('from');
const toSelect = document.getElementById('to');
const resultContainer = document.getElementById('result');
const loader = document.getElementById('loader');

// Show loading spinner
function showLoader() {
  loader.classList.remove('hidden');
}

// Hide loading spinner
function hideLoader() {
  loader.classList.add('hidden');
}

// Fetch and populate currency list on page load
window.addEventListener('load', async () => {
  showLoader(); // Show spinner during load

  try {
    const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
    const data = await res.json();
    const currencies = Object.keys(data.rates);

    // Clear existing options
    fromSelect.innerHTML = '';
    toSelect.innerHTML = '';

    // Fill dropdowns with currency options
    currencies.forEach(currency => {
      fromSelect.innerHTML += `<option value="${currency}">${currency}</option>`;
      toSelect.innerHTML += `<option value="${currency}">${currency}</option>`;
    });
  } catch (e) {
    resultContainer.textContent = `${e.message}`;
  }

  hideLoader(); // Hide spinner after loading
});

// Handle currency conversion when form is submitted
form.addEventListener('submit', convertCurrency);

async function convertCurrency(e) {
  e.preventDefault();

  const amount = parseFloat(amountInp.value);
  const fromCurrency = fromSelect.value;
  const toCurrency = toSelect.value;

  // Validate input amount
  if (isNaN(amount) || amount <= 0) {
    resultContainer.textContent = 'Enter a valid positive amount';
    return;
  }

  showLoader(); // Show spinner during conversion

  try {
    // Fetch exchange rates for selected currency
    const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
    const data = await res.json();
    const rate = data.rates[toCurrency];

    // Calculate and display result
    const convertedAmount = (amount * rate).toFixed(2);
    resultContainer.textContent = `${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
  } catch (e) {
    resultContainer.textContent = `${e.message}`;
  }

  hideLoader(); // Hide spinner after conversion
}
