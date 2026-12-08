// Берём курсы с бесплатного API (база — USD)
const API_URL = "https://open.er-api.com/v6/latest/USD";

const amountInput = document.getElementById("amount");
const fromSelect = document.getElementById("from");
const toSelect = document.getElementById("to");
const resultEl = document.getElementById("result");
const convertBtn = document.getElementById("convert");

convertBtn.addEventListener("click", async function () {
  const amount = parseFloat(amountInput.value);
  const from = fromSelect.value;
  const to = toSelect.value;

  if (!amount || amount <= 0) {
    resultEl.textContent = "Введите сумму больше 0";
    return;
  }

  if (from === to) {
    resultEl.textContent = "Выберите разные валюты";
    return;
  }

  resultEl.textContent = "Считаем...";

  try {
    // Загружаем курсы
    const res = await fetch(API_URL);
    const data = await res.json();

    if (data.result !== "success") {
      resultEl.textContent = "Ошибка при получении курсов";
      return;
    }

    const rates = data.rates;

    // Проверяем, что такие валюты есть
    if (!rates[from] || !rates[to]) {
      resultEl.textContent = "Неизвестная валюта";
      return;
    }

    // Сначала переводим в USD, потом в нужную валюту
    const amountInUSD = amount / rates[from];
    const converted = amountInUSD * rates[to];

    resultEl.textContent =
      amount.toFixed(2) + " " + from + " = " + converted.toFixed(2) + " " + to;
  } catch (e) {
    console.error(e);
    resultEl.textContent = "Ошибка сети или API";
  }
});
