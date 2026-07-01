(function () {
  const UNIT_GROUPS = {
    length: {
      meter: 1,
      kilometer: 1000,
      centimeter: 0.01,
      mile: 1609.344,
      foot: 0.3048,
    },
    weight: {
      gram: 1,
      kilogram: 1000,
      pound: 453.59237,
      ounce: 28.349523125,
    },
    time: {
      second: 1,
      minute: 60,
      hour: 3600,
      day: 86400,
    },
  };

  const FALLBACK_RATES = {
    base: "USD",
    date: "demo-fallback",
    rates: { USD: 1, EUR: 0.92, COP: 4100, MXN: 18.2, JPY: 157, GBP: 0.78 },
  };

  function convertUnit(category, from, to, amount) {
    const value = Number(amount);
    if (!Number.isFinite(value)) throw new Error("Enter a valid number.");
    if (category === "temperature") return convertTemperature(from, to, value);
    const group = UNIT_GROUPS[category];
    if (!group || !group[from] || !group[to]) throw new Error("Unsupported conversion.");
    return (value * group[from]) / group[to];
  }

  function convertTemperature(from, to, amount) {
    const value = Number(amount);
    if (!Number.isFinite(value)) throw new Error("Enter a valid number.");
    let celsius = value;
    if (from === "fahrenheit") celsius = (value - 32) * 5 / 9;
    if (from === "kelvin") celsius = value - 273.15;
    if (to === "fahrenheit") return celsius * 9 / 5 + 32;
    if (to === "kelvin") return celsius + 273.15;
    if (to === "celsius") return celsius;
    throw new Error("Unsupported temperature unit.");
  }

  function convertCurrency(from, to, amount, ratesData) {
    const value = Number(amount);
    if (!Number.isFinite(value)) throw new Error("Enter a valid number.");
    const rates = ratesData.rates;
    if (!rates[from] || !rates[to]) throw new Error("Unsupported currency.");
    const valueInBase = value / rates[from];
    return valueInBase * rates[to];
  }

  function formatResult(value) {
    return Number(value).toLocaleString(undefined, { maximumFractionDigits: 6 });
  }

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
})();
