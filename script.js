//Exchange rates relative to USD
const exchangeRate = {
            USD: 1,     // Base currency
            EUR: 0.85,  // 1 USD = 0.85 EUR
            GBP: 0.73,  // 1 USD = 0.73 GBP
            ZAR: 18.50  // 1 USD = 18.50 ZAR
        };

document.getElementById("convertorForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form submission

    //Get user values
    const fromCurrency = document.getElementById("currencyDropdown").value;
    const toCurrency = document.getElementById("convertorDropdown").value;
    const amount = parseFloat(document.getElementById("amount").value);

    //Validation
    if (!fromCurrency || !toCurrency) {
        document.getElementById('result').innerText = "Please select both currencies.";
        return;
    }
    if (isNaN(amount) || amount <= 0) {
        document.getElementById('result').innerText = "Please enter a valid amount.";
        return;
    }
    if (fromCurrency === toCurrency) {
        document.getElementById('result').innerHTML = `${amount} ${fromCurrency} = ${amount} ${toCurrency}`;
        return;
    }

    //Convert to USD first, then to target currency
    const amountInUSD = amount / exchangeRate[fromCurrency];
    const convertedAmount = amountInUSD * exchangeRate[toCurrency];

    //Display result
    document.getElementById('result').innerHTML = `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
});