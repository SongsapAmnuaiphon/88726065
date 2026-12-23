


function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected);
  console.log(ok ? "PASS" : "FAIL", label, ok ? "" : `ได้ ${JSON.stringify(actual)} ควรได้ ${JSON.stringify(expected)}`);
}


function celsiusToFahrenheit(c) {
  const f = c * 9 / 5 + 32;
  return `${c}°C = ${f}°F`;
}


check("A1", celsiusToFahrenheit(30), "30°C = 86°F");
check("A1", celsiusToFahrenheit(0), "0°C = 32°F");
check("A1", celsiusToFahrenheit(100), "100°C = 212°F");


function describe(x) {
  if (x === null) {
    return "null";
  }
  if (Array.isArray(x)) {
    return "array";
  }
  return typeof x;
}


check("A2", describe(null), "null");
check("A2", describe([1]), "array");
check("A2", describe("a"), "string");
check("A2", describe(undefined), "undefined");
check("A2", describe({}), "object");