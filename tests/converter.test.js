import assert from "node:assert/strict";
import { FALLBACK_RATES, convertCurrency, convertTemperature, convertUnit } from "../src/converterCore.js";

assert.equal(convertUnit("length", "meter", "centimeter", 2), 200);
assert.equal(convertUnit("weight", "kilogram", "gram", 3), 3000);
assert.equal(convertUnit("time", "hour", "minute", 2), 120);
assert.equal(convertTemperature("celsius", "fahrenheit", 0), 32);
assert.equal(convertTemperature("kelvin", "celsius", 273.15), 0);
assert.ok(Math.abs(convertCurrency("USD", "EUR", 10, FALLBACK_RATES) - 9.2) < 0.000001);
assert.throws(() => convertUnit("length", "meter", "moon", 1), /Unsupported/);

console.log("Dorien Converter tests passed");
