export const UNIT_GROUPS = {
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

export const FALLBACK_RATES = {
  base: "USD",
  date: "demo-fallback",
  rates: { USD: 1, EUR: 0.92, COP: 4100, MXN: 18.2, JPY: 157, GBP: 0.78 },
};

export function convertUnit(category, from, to, amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) throw new Error("Enter a valid number.");
  if (category === "temperature") return convertTemperature(from, to, value);
  const group = UNIT_GROUPS[category];
  if (!group || !group[from] || !group[to]) throw new Error("Unsupported conversion.");
  return (value * group[from]) / group[to];
}

export function convertTemperature(from, to, amount) {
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

export function convertCurrency(from, to, amount, ratesData) {
  const value = Number(amount);
  if (!Number.isFinite(value)) throw new Error("Enter a valid number.");
  const rates = ratesData.rates;
  if (!rates[from] || !rates[to]) throw new Error("Unsupported currency.");
  const valueInBase = value / rates[from];
  return valueInBase * rates[to];
}

export function formatResult(value) {
  return Number(value).toLocaleString(undefined, { maximumFractionDigits: 6 });
}
