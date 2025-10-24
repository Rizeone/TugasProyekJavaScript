const exchangeRates = {
    USD: { USD: 1, EUR: 0.85, GBP: 0.73, JPY: 110.5, IDR: 15600 },
    EUR: { USD: 1.18, EUR: 1, GBP: 0.86, JPY: 130.0, IDR: 16800 },
    GBP: { USD: 1.37, EUR: 1.16, GBP: 1, JPY: 151.0, IDR: 19500 },
    JPY: { USD: 0.00905, EUR: 0.00769, GBP: 0.00662, JPY: 1, IDR: 140 },
    IDR: { USD: 0.000064, EUR: 0.000060, GBP: 0.000051, JPY: 0.00714, IDR: 1 }
};

const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('from-currency');
const toCurrencySelect = document.getElementById('to-currency');
const swapBtn = document.getElementById('swap-btn');
const convertBtn = document.getElementById('convert-btn');
const resetBtn = document.getElementById('reset-btn');
const conversionResult = document.getElementById('conversion-result');
const targetCurrency = document.getElementById('target-currency');
const exchangeRateDisplay = document.getElementById('exchange-rate');

function convertCurrency() {
    const amount = parseFloat(amountInput.value);
    const fromCurrency = fromCurrencySelect.value;
    const toCurrency = toCurrencySelect.value;
    
    if (isNaN(amount) || amount <= 0) {
        alert('Masukkan jumlah uang yang valid (angka positif)');
        return;
    }
    
    const rate = exchangeRates[fromCurrency][toCurrency];
    const result = amount * rate;
    
    conversionResult.textContent = formatCurrency(result, toCurrency);
    targetCurrency.textContent = toCurrency;
    
    updateExchangeRateDisplay(fromCurrency, toCurrency, rate);
}

function formatCurrency(amount, currency) {
    const formatter = new Intl.NumberFormat('id-ID', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    
    return formatter.format(amount);
}

function updateExchangeRateDisplay(fromCurrency, toCurrency, rate) {
    const formattedRate = formatCurrency(rate, toCurrency);
    exchangeRateDisplay.textContent = `Kurs: 1 ${fromCurrency} = ${formattedRate} ${toCurrency}`;
}

function swapCurrencies() {
    const fromValue = fromCurrencySelect.value;
    const toValue = toCurrencySelect.value;
    
    fromCurrencySelect.value = toValue;
    toCurrencySelect.value = fromValue;
    
    if (amountInput.value && parseFloat(amountInput.value) > 0) {
        convertCurrency();
    } else {
        updateExchangeRateDisplay(fromCurrencySelect.value, toCurrencySelect.value, 
            exchangeRates[fromCurrencySelect.value][toCurrencySelect.value]);
    }
}

function resetConverter() {
    amountInput.value = '';
    fromCurrencySelect.value = 'IDR';
    toCurrencySelect.value = 'USD';
    conversionResult.textContent = '0.00';
    targetCurrency.textContent = 'USD';
    updateExchangeRateDisplay('IDR', 'USD', exchangeRates.IDR.USD);
}

function initializeConverter() {
    updateExchangeRateDisplay('IDR', 'USD', exchangeRates.IDR.USD);
    
    amountInput.addEventListener('input', function() {
        if (this.value && parseFloat(this.value) > 0) {
            convertCurrency();
        }
    });
    
    fromCurrencySelect.addEventListener('change', function() {
        if (amountInput.value && parseFloat(amountInput.value) > 0) {
            convertCurrency();
        } else {
            updateExchangeRateDisplay(this.value, toCurrencySelect.value, 
                exchangeRates[this.value][toCurrencySelect.value]);
        }
    });
    
    toCurrencySelect.addEventListener('change', function() {
        if (amountInput.value && parseFloat(amountInput.value) > 0) {
            convertCurrency();
        } else {
            updateExchangeRateDisplay(fromCurrencySelect.value, this.value, 
                exchangeRates[fromCurrencySelect.value][this.value]);
        }
    });
    
    swapBtn.addEventListener('click', swapCurrencies);
    convertBtn.addEventListener('click', convertCurrency);
    resetBtn.addEventListener('click', resetConverter);
    
    amountInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            convertCurrency();
        }
    });
}

document.addEventListener('DOMContentLoaded', initializeConverter);