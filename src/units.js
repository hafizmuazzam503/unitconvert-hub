export const CATEGORIES = {
  Length: { units: { Millimeter: .001, Centimeter: .01, Meter: 1, Kilometer: 1000, Inch: .0254, Foot: .3048, Yard: .9144, Mile: 1609.344, "Nautical mile": 1852 } },
  Mass: { units: { Milligram: .000001, Gram: .001, Kilogram: 1, Tonne: 1000, Ounce: .028349523125, Pound: .45359237, Stone: 6.35029318 } },
  Temperature: { units: { Celsius: "temp", Fahrenheit: "temp", Kelvin: "temp" } },
  Area: { units: { "Square centimeter": .0001, "Square meter": 1, "Square kilometer": 1e6, Hectare: 10000, Acre: 4046.8564224, "Square foot": .09290304, "Square mile": 2589988.110336 } },
  Volume: { units: { Milliliter: .001, Liter: 1, "Cubic meter": 1000, "US gallon": 3.785411784, "US quart": .946352946, "US cup": .2365882365, "US fluid ounce": .0295735295625, "Imperial gallon": 4.54609 } },
  Speed: { units: { "Meters per second": 1, "Kilometers per hour": 1/3.6, "Miles per hour": .44704, Knot: .5144444444, "Feet per second": .3048 } },
  Data: { units: { Bit: 1/8, Byte: 1, Kilobyte: 1000, Megabyte: 1e6, Gigabyte: 1e9, Terabyte: 1e12, Kibibyte: 1024, Mebibyte: 1048576, Gibibyte: 1073741824, Tebibyte: 1099511627776 } },
  Pressure: { units: { Pascal: 1, Kilopascal: 1000, Bar: 100000, "Standard atmosphere": 101325, PSI: 6894.757293168, Torr: 133.322368421 } }
};
export function convert(value, category, from, to) {
  const n = Number(value);
  if (!Number.isFinite(n)) throw new Error("Enter a valid number.");
  if (!CATEGORIES[category]?.units[from] || !CATEGORIES[category]?.units[to]) throw new Error("Choose valid units.");
  if (from === to) return n;
  if (category === "Temperature") {
    let c = n;
    if (from === "Fahrenheit") c = (n - 32) * 5 / 9;
    if (from === "Kelvin") c = n - 273.15;
    if (to === "Fahrenheit") return c * 9 / 5 + 32;
    if (to === "Kelvin") return c + 273.15;
    return c;
  }
  return n * CATEGORIES[category].units[from] / CATEGORIES[category].units[to];
}
export function formatResult(value, precision = 8) {
  if (!Number.isFinite(value)) return "—";
  if (Object.is(value, -0)) value = 0;
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: precision, useGrouping: true }).format(value);
}
export function getDefaultUnits(category) {
  const names = Object.keys(CATEGORIES[category].units);
  return [names[0], names[1] || names[0]];
}