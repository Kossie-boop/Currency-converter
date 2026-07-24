const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const convertBtn = document.getElementById("convert-btn");
const resultText = document.getElementById("result-text");

async function convertCurrency() {
  const amount = amountInput.value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  resultText.innerText = "Fetching rates...";

  try {
    const response = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    if (!response.ok) {
      throw new Error("Failed to fetch exchange rates.");
    }
    const data = await response.json();
    const rate = data.rates[to];
    const convertedAmount = (amount * rate).toFixed(2);

    resultText.innerText = `${amount} ${from} = ${convertedAmount} ${to}`;
  } catch (error) {
    resultText.innerText = "Error: Unable to fetch conversion data.";
    console.error(error);
  }
}
convertBtn.addEventListener("click", convertCurrency);
