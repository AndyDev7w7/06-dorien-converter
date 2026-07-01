import { FALLBACK_RATES, UNIT_GROUPS, convertCurrency, convertUnit, formatResult } from "./converterCore.js";

const amount = document.querySelector("#amount");
const fromUnit = document.querySelector("#fromUnit");
const toUnit = document.querySelector("#toUnit");
const result = document.querySelector("#result");
const status = document.querySelector("#status");
const swap = document.querySelector("#swap");
const tabs = document.querySelectorAll(".tabs button");

const labels = {
  temperature: ["celsius", "fahrenheit", "kelvin"],
  currency: ["USD", "EUR", "COP", "MXN", "JPY", "GBP"],
};
let currentCategory = "length";
let rates = FALLBACK_RATES;

function unitsFor(category) {
  if (category === "temperature" || category === "currency") return labels[category];
  return Object.keys(UNIT_GROUPS[category]);
}

function fillSelects() {
  const units = unitsFor(currentCategory);
  fromUnit.innerHTML = units.map((unit) => `<option>${unit}</option>`).join("");
  toUnit.innerHTML = units.map((unit) => `<option>${unit}</option>`).join("");
  toUnit.selectedIndex = Math.min(1, units.length - 1);
}

async function loadRates() {
  try {
    const response = await fetch("https://api.frankfurter.app/latest?from=USD");
    if (!response.ok) throw new Error("Rate API failed");
    const data = await response.json();
    rates = { base: "USD", date: data.date, rates: { USD: 1, ...data.rates, COP: FALLBACK_RATES.rates.COP, MXN: data.rates.MXN || FALLBACK_RATES.rates.MXN } };
    status.textContent = `Live currency rates loaded (${rates.date}).`;
  } catch {
    rates = FALLBACK_RATES;
    status.textContent = "Currency API failed. Using demo fallback rates.";
  }
}

function calculate() {
  try {
    const value = currentCategory === "currency"
      ? convertCurrency(fromUnit.value, toUnit.value, amount.value, rates)
      : convertUnit(currentCategory, fromUnit.value, toUnit.value, amount.value);
    result.textContent = formatResult(value);
  } catch (error) {
    result.textContent = "Error";
    status.textContent = error.message;
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", async () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    currentCategory = tab.dataset.category;
    fillSelects();
    if (currentCategory === "currency") await loadRates();
    else status.textContent = "Ready.";
    calculate();
  });
});

[amount, fromUnit, toUnit].forEach((element) => element.addEventListener("input", calculate));
swap.addEventListener("click", () => {
  const previous = fromUnit.value;
  fromUnit.value = toUnit.value;
  toUnit.value = previous;
  calculate();
});

fillSelects();
calculate();
status.textContent = "Ready.";
