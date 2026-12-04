// Full name: Majane [MARY JANE DG. MAMARIL]
// IV-BSIT C | N2 | 2026-11-22
exports.add = function (x, y) { return x + y; };
exports.subtract = function (x, y) { return x - y; };
exports.multiply = function (x, y) { return x * y; };
exports.divide = function (x, y) {
  if (y === 0) throw new Error('The divisor must not be zero.');
  const quotient = x / y;
  return quotient;
};
exports.average = function (x, y) {
  const total = x + y;
  return total / 2;
};
